import { effect } from '@preact/signals';
import MetadataManager from '../src/MetadataManager';

interface ExampleMetadata {
	category?: string[];
	type?: string;
	page?: number;
}

describe('MetadataManager', () => {
	it('types resolve', () => {
		const mdManager = new MetadataManager<ExampleMetadata>();

		mdManager.setParameter('type', 'article');
		mdManager.setParameter('page', 3);
		mdManager.setParameter('category', ['programming', 'typescript']);

		const type = mdManager.getParameter('type')?.value;
		const page = mdManager.getParameter('page')?.value;
		const category = mdManager.getParameter('category')?.value;
		//@ts-expect-error
		const nothing = mdManager.getParameter('nothing');

		expect(type).toEqual('article');
		expect(page).toEqual(3);
		expect(category).toEqual(['programming', 'typescript']);
		expect(nothing).toBeUndefined();
	});

	it('update triggers signal effect', async () => {
		const mdManager = new MetadataManager<ExampleMetadata>();

		mdManager.setParameter('type', 'article');

		expect(mdManager.getParameter('type')?.value).toEqual('article');

		const updated = new Promise((resolve) => {
			let value: string | undefined;
			effect(() => {
				value = mdManager.getParameter('type')?.value;
				if (value === 'homepage') resolve(value);
			});
		});

		mdManager.setParameter('type', 'homepage');
		await expect(updated).resolves.toEqual('homepage');
	});

	it('removing a parameter triggers signal effect', async () => {
		const mdManager = new MetadataManager<ExampleMetadata>();

		mdManager.setParameter('type', 'article');

		expect(mdManager.getParameter('type')?.value).toEqual('article');

		const updated = new Promise((resolve) => {
			let value: string | undefined;
			effect(() => {
				value = mdManager.getParameter('type')?.value;
				if (value === undefined) resolve(value);
			});
		});

		mdManager.removeParameter('type');
		await expect(updated).resolves.toBeUndefined();
	});

	it('signal triggered from getParameter returned value', async () => {
		const mdManager = new MetadataManager<ExampleMetadata>();

		mdManager.setParameter('type', 'article');

		let type = mdManager.getParameter('type');

		expect(mdManager.getParameter('type')?.value).toEqual('article');

		const updated = new Promise((resolve) => {
			let value: string | undefined;
			effect(() => {
				value = mdManager.getParameter('type')?.value;
				if (value === 'updated') resolve(value);
			});
		});

		type!.value = 'updated';
		await expect(updated).resolves.toEqual('updated');
	});
});

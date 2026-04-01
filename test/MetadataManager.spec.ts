import MetadataManager from "../src/MetadataManager";

interface ExampleMetadata {
	category: string;
	type: string;
	page: number;
}

describe("MetadataManager", () => {
	it("types resolve", () => {
		const mdManager = new MetadataManager<ExampleMetadata>();

		mdManager.setParameter("type", "article");
		mdManager.setParameter("page", 3);
		mdManager.setParameter("category", "programming", "typescript");

		const type = mdManager.getParameter("type")?.value.pop();
		const page = mdManager.getParameter("page")?.value.pop();
		const category = mdManager.getParameter("category")?.value;
		//@ts-expect-error
		const nothing = mdManager.getParameter("nothing");

		expect(type).toEqual("article");
		expect(page).toEqual(3);
		expect(category).toEqual(["programming", "typescript"]);
		expect(nothing).toBeUndefined();
	});
});

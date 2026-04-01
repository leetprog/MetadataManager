import * as signals from "@preact/signals";

class MetadataManager<T> {
	// private signalStore: Partial<
	//   Record<keyof T, signals.Signal<Array<T[keyof T]>>>
	// > = {};
	signalStore: { [K in keyof T]?: signals.Signal<Array<T[K]>> } = {};

	setParameter<K extends keyof typeof this.signalStore>(
		key: K,
		...values: Array<T[K]>
	) {
		if (!this.signalStore[key]) {
			this.signalStore[key] = signals.signal(values);
		} else {
			this.signalStore[key].value.push(...values);
		}
	}

	getParameter<K extends keyof typeof this.signalStore>(key: K) {
		return this.signalStore[key];
	}
}

export default MetadataManager;

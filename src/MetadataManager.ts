import * as signals from "@preact/signals";

class MetadataManager<T> {
	signalStore: { [K in keyof T]?: signals.Signal<T[K]> } = {};

	setParameter<K extends keyof typeof this.signalStore>(key: K, value: T[K]) {
		if (!this.signalStore[key]) {
			this.signalStore[key] = signals.signal(value);
		} else {
			this.signalStore[key].value = value;
		}
	}

	getParameter<K extends keyof typeof this.signalStore>(key: K) {
		return this.signalStore[key];
	}

	removeParameter<K extends keyof typeof this.signalStore>(key: K) {
		if (this.signalStore[key]) this.signalStore[key].value = undefined!;
		delete this.signalStore[key];
	}
}

export default MetadataManager;

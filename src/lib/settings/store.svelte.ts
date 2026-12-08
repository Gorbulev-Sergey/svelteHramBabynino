interface IStore {
	posts: {
		pinned: {
			columns: number;
			step: number;
			record: Record<string, { all: number; current: number }>;
		};
		notPinned: {
			columns: number;
			step: number;
			record: Record<string, { all: number; current: number }>;
		};
	};
	ADMIN: {
		sidebar: {
			width?: number;
			height?: number;
			isOpen: boolean;
		};
	};
}

export let STORE = $state<IStore>({
	posts: {
		pinned: {
			columns: 4,
			step: 8,
			record: {} as Record<string, { all: number; current: number }>
		},
		notPinned: {
			columns: 4,
			step: 8,
			record: {} as Record<string, { all: number; current: number }>
		}
	},
	ADMIN: {
		sidebar: {
			width: 0,
			height: 100,
			isOpen: true
		}
	}
});

// Utility type for making certain attributes optional
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

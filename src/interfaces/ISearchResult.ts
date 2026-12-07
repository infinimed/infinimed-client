export type ISearchResult = {
  name: string;
  id: string;
  category: 'medicine' | 'service' | 'test';
  image?: string;
};

/**
 * Where a home-screen service category leads. Pharmacy and Tests at Home are
 * shop-style catalogues with their own pages; every other category goes
 * through the sub-category -> service -> appointment flow.
 */
export const categoryHref = (category: { _id: string | number; name: string }) => {
  if (category.name.includes('Pharmacy')) return '/pharmacy';
  if (category.name.includes('Tests')) return '/tests';
  return `/issue/services/${category.name.split(' ').join('-')}?_id=${category._id}`;
};

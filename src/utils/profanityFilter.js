import filter from 'leo-profanity';

const words = [
  ...new Set([
    ...filter.getDictionary('en'),
    ...filter.getDictionary('ru'),
  ]),
];

filter.addDictionary('en-ru', words);
filter.loadDictionary('en-ru');

export default filter;
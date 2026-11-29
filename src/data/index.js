import rawProfessionals from './profissionais.json';
import rawKeywords from './palavras-chave.json';
import { prepareCategoryKeywords, prepareProfessionals, getCategories } from '../utils/professionals.js';

export const professionals = prepareProfessionals(rawProfessionals, prepareCategoryKeywords(rawKeywords));
export const categories = getCategories(professionals);

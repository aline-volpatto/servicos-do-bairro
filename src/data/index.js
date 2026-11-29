import rawProfessionals from './profissionais.json';
import { prepareProfessionals, getCategories } from '../utils/professionals.js';

export const professionals = prepareProfessionals(rawProfessionals);
export const categories = getCategories(professionals);

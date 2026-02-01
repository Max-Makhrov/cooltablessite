import type { PageServerLoad } from './$types';
import { fetchFormulas, sortFormulasByDate, type Formula } from '$lib/formulas';

export const load: PageServerLoad = async () => {
	const formulas: Formula[] = await fetchFormulas();
	return { formulas: sortFormulasByDate(formulas) };
};

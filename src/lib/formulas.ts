export interface Formula {
	iconName: string;
	name: string;
	updated: string;
	category: string;
	image: string;
	definition: string;
	parameters: string;
	usage: string;
	tweet: string;
	spreadsheet: string;
	youtube: string;
	stackOverflow: string;
}

const CSV_URL =
	'https://docs.google.com/spreadsheets/d/e/2PACX-1vSzxp_8V7dDtjrMBJ0iEUkhUPrn6k5mMbbOCy_yEemSBk3exnakPYkaMmj39FTjSs0l3orAcaxYk98H/pub?gid=0&single=true&output=csv';

function parseCSV(csv: string): Record<string, string>[] {
	const rows: string[][] = [];
	let currentRow: string[] = [];
	let currentField = '';
	let inQuotes = false;

	for (let i = 0; i < csv.length; i++) {
		const char = csv[i];
		const nextChar = csv[i + 1];

		if (char === '"') {
			if (inQuotes && nextChar === '"') {
				// Escaped quote
				currentField += '"';
				i++;
			} else {
				// Toggle quote state
				inQuotes = !inQuotes;
			}
		} else if (char === ',' && !inQuotes) {
			// Field separator
			currentRow.push(currentField);
			currentField = '';
		} else if ((char === '\n' || (char === '\r' && nextChar === '\n')) && !inQuotes) {
			// Row separator
			if (char === '\r') i++; // Skip \n in \r\n
			currentRow.push(currentField);
			if (currentRow.some((f) => f.trim())) {
				rows.push(currentRow);
			}
			currentRow = [];
			currentField = '';
		} else if (char === '\r' && !inQuotes) {
			// Row separator (just \r)
			currentRow.push(currentField);
			if (currentRow.some((f) => f.trim())) {
				rows.push(currentRow);
			}
			currentRow = [];
			currentField = '';
		} else {
			currentField += char;
		}
	}

	// Don't forget last field/row
	if (currentField || currentRow.length > 0) {
		currentRow.push(currentField);
		if (currentRow.some((f) => f.trim())) {
			rows.push(currentRow);
		}
	}

	if (rows.length === 0) return [];

	const headers = rows[0];
	const result: Record<string, string>[] = [];

	for (let i = 1; i < rows.length; i++) {
		const values = rows[i];
		const row: Record<string, string> = {};
		headers.forEach((header, index) => {
			row[header] = values[index] || '';
		});
		result.push(row);
	}

	return result;
}

function mapRowToFormula(row: Record<string, string>): Formula {
	return {
		iconName: row['Icon_Name'] || '',
		name: row['Name'] || '',
		updated: row['Updated'] || '',
		category: row['Icon_Category'] || '',
		image: row['Image'] || '',
		definition: row['Definition'] || '',
		parameters: row['Parameters'] || '',
		usage: row['Usage'] || '',
		tweet: row['Tweet'] || '',
		spreadsheet: row['Spreadsheet'] || '',
		youtube: row['YouTube'] || '',
		stackOverflow: row['StackOverflow'] || ''
	};
}

export async function fetchFormulas(): Promise<Formula[]> {
	const response = await fetch(CSV_URL);
	if (!response.ok) {
		throw new Error(`Failed to fetch formulas: ${response.status}`);
	}
	const csv = await response.text();
	const rows = parseCSV(csv);
	return rows.map(mapRowToFormula);
}

export function sortFormulasByDate(formulas: Formula[]): Formula[] {
	return [...formulas].sort((a, b) => {
		const dateA = a.updated ? new Date(a.updated).getTime() : 0;
		const dateB = b.updated ? new Date(b.updated).getTime() : 0;
		return dateB - dateA;
	});
}

export function searchFormulas(formulas: Formula[], query: string): Formula[] {
	if (!query.trim()) return formulas;
	const q = query.toLowerCase();
	return formulas.filter(
		(f) =>
			f.name.toLowerCase().includes(q) ||
			f.usage.toLowerCase().includes(q) ||
			f.definition.toLowerCase().includes(q)
	);
}

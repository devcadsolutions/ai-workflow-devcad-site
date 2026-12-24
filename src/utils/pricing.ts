import { BUSINESS, hasStartingPrice } from '../content/business';

/** Append the starting price to the cost FAQ answer when one is set. */
export function withStartingPrice(answer: string): string {
  if (!hasStartingPrice()) return answer;
  const note = BUSINESS.pilotStartingPriceNote ? ` ${BUSINESS.pilotStartingPriceNote}` : '';
  return `${answer} As a guide, pilots start at ${BUSINESS.pilotStartingPrice}${note}.`;
}

import assert from "node:assert/strict";
import { currentPromotions, defaultServices, displayPriceFrom, mergeServices } from "../src/content/defaults.ts";

assert.equal(mergeServices(undefined).length, defaultServices.length);
assert.deepEqual(mergeServices([]), []);
assert.deepEqual(currentPromotions([], true), []);

const [wash] = mergeServices([{
	title: "Детейлинг-мойка",
	slug: "deteyling-moyka",
	description: "Безопасная мойка кузова.",
	priceFrom: "4700",
}]);
assert.equal(wash.priceFrom, displayPriceFrom("4700"));
assert.match(wash.priceFrom, /^от 4\s700 ₽$/);
assert.deepEqual(wash.priceOptions, []);
assert.deepEqual(wash.outcomes, []);
assert.equal(wash.duration, "");
assert.doesNotMatch(wash.seoDescription, /900/);

assert.equal(mergeServices([{ title: "Детейлинг-мойка", slug: "deteyling-moyka" }])[0].priceFrom, "По запросу");
assert.deepEqual(currentPromotions([{ title: "Старая акция", permanent: false, validUntil: "2026-08-01" }], true, new Date("2026-11-29T00:00:00+03:00")), []);

console.log("CMS content checks passed");

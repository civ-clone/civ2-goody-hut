"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = exports.OWN_OUTCOME = void 0;
const Action_1 = require("@civ-clone/core-goody-hut/Rules/Action");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const action_1 = require("../../lib/action");
const core_random_1 = require("@civ-clone/core-random");
/** The id of the rule that offers Civilization II's own outcome, which `discovered` tells from an add-on's by it. */
exports.OWN_OUTCOME = 'civ2-goody-hut:goody-hut/action/outcome';
/**
 * What a hut offers the unit that opens it: Civilization II's one outcome (`lib/outcome`), which draws its random
 *  numbers as it's asked for, so a hut is asked once. An add-on offers another with an `Action` rule of its own, as it
 *  does to Civilization's huts.
 */
const getRules = (dependencies, randomNumberGenerator = core_random_1.instance) => [
    new Action_1.default(exports.OWN_OUTCOME, new Effect_1.default((goodyHut, unit) => (0, action_1.default)(dependencies, goodyHut, unit, randomNumberGenerator))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=action.js.map
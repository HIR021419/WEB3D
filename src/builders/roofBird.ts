// TODO move this into house file
const RoofBird = {
    NONE: 'None',
    PARROT: 'PARROT',
    FLAMINGO: 'FLAMINGO',
}

type RoofBird = (typeof RoofBird)[keyof typeof RoofBird];

export default RoofBird;
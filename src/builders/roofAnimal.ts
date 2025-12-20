const RoofAnimal = {
    NONE: 'None',
    PARROT: 'PARROT',
    FLAMINGO: 'FLAMINGO',
}

type RoofAnimal = (typeof RoofAnimal)[keyof typeof RoofAnimal];

export default RoofAnimal;
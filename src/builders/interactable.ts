export abstract class Interactable {
    public abstract interact(): void;
}

export function isInteractable(object: any): object is Interactable {
    return typeof object.interact === 'function';
}
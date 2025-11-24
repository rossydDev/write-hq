export interface Script {
    id: string;
    title: string;
    pages: Page[];
}

export interface Page {
    id: string;
    number: number;
    panels: Panel[];
}

export interface Panel {
    id: string;
    number: number;
    elements: PanelElement[];
}

export type PanelElement = ActionElement | SceneElement | DialogueElement | SfxElement;

export interface SceneElement {
    type : "scene";
    text: string;
}

export interface ActionElement {
    type: "action";
    text: string;
}


export interface DialogueElement {
    type: "dialogue";
    character: string;
    text: string;
}

export interface SfxElement {
    type: "sfx";
    text: string;
}
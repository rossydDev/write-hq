"use client";

import EditableElement from "./EditableElement";

interface DialogueElementProps {
    character: string;
    text: string;
    onCharacterChange: (value: string) => void;
    onTextChange: (value: string) => void;
}

export default function DialogueElement({
    character,
    text,
    onCharacterChange,
    onTextChange,
} : DialogueElementProps) {
    return (
        <div className="space-y-2">
            <input
            value={character}
            onChange={ (e) => onCharacterChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded bg-white font-bold uppercase"
            />
            <EditableElement text = {text} onChange={onTextChange} />
        </div>
    )
}
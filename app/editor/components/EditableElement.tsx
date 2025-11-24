"use client";

import { useEditor, EditorContent} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";

interface EditableElementProps {
    text: String,
    onChange: (value: string) => void;
}

export default function EditableElement( {text, onChange}: EditableElementProps) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: text,
        immediatelyRender: false,
        onUpdate( { editor} ) {
            onChange(editor.getHTML());
        }, 
        editorProps: {
            attributes : {
                class:
                "min-h-[36px] w-full p-2 border border-transparent rounded outline-none bg-transparent", 
            }
        }
    });

    // Se o texto mudar externamente, atualiza o editor
    useEffect( () => {
        if (editor && editor.getHTML() !== text) {
            editor.commands.setContent(text);
        }
    }, [text, editor]);

    if (!editor) {
        return (
            <div className="min-h-[80px] border border-gray-300 rounded p-2 bg-white"></div>
        )
    }

    return (
        <div>
            <EditorContent editor={editor} />
        </div>
    )
}
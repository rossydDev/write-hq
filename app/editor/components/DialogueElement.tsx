"use client";

import { useState } from "react";
import EditableElement from "./EditableElement";

interface DialogueElementProps {
  character: string;
  role?: string;
  text: string;

  onCharacterChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onTextChange: (value: string) => void;
}

export default function DialogueElement({
  character,
  role,
  text,
  onCharacterChange,
  onRoleChange,
  onTextChange,
}: DialogueElementProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  function handleRoleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      setShowRoleMenu(true);
    }

    // you can handle Escape to close
    if (e.key === "Escape") {
      setShowRoleMenu(false);
    }
  }

  const roleOptions = [
    "pensando",
    "gritando",
    "sussurrando",
    "narrando",
  ];

  return (
    <div className="w-full">
      {/* Linha principal: personagem + role + ":" + texto */}
      <div className="flex items-start gap-3 w-full bg-white rounded p-2 border border-gray-100 shadow-sm">
        {/* LEFT: character + role + ":" */}
        <div className="flex items-center gap-2 min-w-[320px]">
          {/* Nome do personagem */}
          <input
            value={character}
            onChange={(e) => onCharacterChange(e.target.value)}
            className="appearance-none p-2 font-bold uppercase text-sm rounded border border-transparent focus:border-gray-300 focus:outline-none bg-transparent"
            placeholder="Personagem"
            style={{ minWidth: 120 }}
          />

          {/* role (parenthetical) */}
          <div className="relative">
            <input
              value={role ?? ""}
              onChange={(e) => {
                onRoleChange(e.target.value);
                setShowRoleMenu(false);
              }}
              onKeyDown={handleRoleKeyDown}
              placeholder=""
              className="appearance-none p-2 text-sm italic rounded border border-transparent focus:border-gray-300 focus:outline-none bg-gray-50 min-w-[120px]"
            />

            {/* popup */}
            {showRoleMenu && (
              <div className="absolute z-20 left-0 mt-1 w-44 bg-white border border-gray-200 rounded shadow">
                {roleOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      onRoleChange(opt);
                      setShowRoleMenu(false);
                    }}
                    className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                  >
                    {opt}
                  </button>
                ))}
                <div className="border-t border-gray-100" />
                <button
                  onClick={() => {
                    onRoleChange("");
                    setShowRoleMenu(false);
                  }}
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                >
                  (nenhum)
                </button>
              </div>
            )}
          </div>

          {/* ":" visual */}
          <span className="font-bold text-sm">:</span>
        </div>

        {/* RIGHT: texto — ocupa resto do espaço */}
        <div className="flex-1">
          {/* damos ao editor uma aparência inline: sem grande cartão, fundo claro e min-height pequeno */}
          <div className="w-full">
            <EditableElement
              text={text}
              onChange={onTextChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

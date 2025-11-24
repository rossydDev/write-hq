"use client";

import { useState } from "react";
import { Script, Page } from "./types";
import { type } from "os";
import { text } from "stream/consumers";
import EditableElement from "./components/EditableElement";
import DialogueElement from "./components/DialogueElement";

export default function EditorPage() {
  //Estado global do roteiro
  const [script, setScript] = useState<Script>({
    id: "script-1",
    title: "Meu Roteiro de HQ",
    pages: [],
  });

  //Página Atualmente selecionada
  const [activePageId, setActivePageId] = useState<string | null>(null);

  function addPage() {
    const newPage: Page = {
      id: crypto.randomUUID(),
      number: script.pages.length + 1,
      panels: [],
    };

    setScript((prev) => ({
      ...prev,
      pages: [...prev.pages, newPage],
    }));

    // Torna a nova página a página ativa
    setActivePageId(newPage.id);
  }

  function addElement(
    panelId: string,
    type: "scene" | "action" | "dialogue" | "sfx"
  ) {
    setScript((prev) => ({
      ...prev,
      pages: prev.pages.map((page) =>
        page.id === activePageId
          ? {
              ...page,
              panels: page.panels.map((panel) =>
                panel.id === panelId
                  ? {
                      ...panel,
                      elements: [
                        ...panel.elements,
                        type === "dialogue"
                          ? {
                              type: "dialogue",
                              character: "Personagem",
                              text: "Digite o diálogo...",
                            }
                          : {
                              type,
                              text: "Digite o texto...",
                            },
                      ],
                    }
                  : panel
              ),
            }
          : page
      ),
    }));
  }

  function updateElementText(panelId: string, elementIndex: number, newText: string) {
    setScript(prev => ({
      ...prev,
      pages: prev.pages.map( page => 
        page.id === activePageId
        ? {
          ...page,
          panels: page.panels.map( panel => 
            panel.id === panelId 
            ? {
              ...panel,
              elements: panel.elements.map( (el, idx) => 
                idx === elementIndex ? {...el, text: newText} : el
              ),
            }
            : panel
          )
        }
        : page
      )
    }))
  }

  function updateDialogueCharacter(panelId: string, elementIndex: number, newName: string) {
    setScript( (prev) => ({
      ...prev,
      pages: prev.pages.map( (page) => 
      page.id === activePageId
      ? {
        ...page,
        panels: page.panels.map( (panel) => 
          panel.id === panelId
          ? {
            ...panel,
            elements: panel.elements.map( (el, idx) => 
              idx === elementIndex
              ? {
                ...el, character: newName
              } : el
            )
          }: panel
        )
      } : page
    )
    }))
  }

  const activePage = script.pages.find((p) => p.id == activePageId);

  return (
    <div className="flex min-h-screen bg-gray-200">
      {/* SideBar */}
      <aside className="w-64 bg-black text-white p-4 border-r border-gray-800">
        <h2 className="text-xl font-bold mb-6">Roteiro HQ</h2>
        <button
          onClick={addPage}
          className="w-full mb-4 p-2 bg-green-600 hover:bg-green-500 rounded"
        >
          + Adicionar Página
        </button>

        <nav className="space-y-2">
          {script.pages.map((page) => (
            <button
              key={page.id}
              onClick={() => setActivePageId(page.id)}
              className={`block w-full text-left p-2 rouded
                                ${
                                  page.id === activePageId
                                    ? "bg-blue-600"
                                    : "bg-gray-700 hover:bg-gray-600"
                                }
                                `}
            >
              Página {page.number}
            </button>
          ))}
        </nav>
      </aside>

      {/* Contéudo principal */}

      <main className="flex-1 p-8">
        <h1 className="text-3x1 font-bold mb-4">Editor de Roteiro HQ</h1>

        {!activePage && (
          <p className="text-gray-700">Nenhuma página selecionada.</p>
        )}

        {activePage && (
          <div className="border border-gray-300 rounded-lg bg-white p-6 shadow min-h-[300px] text-black">
            <h2 className="text-2xl font-bold mb-4">
              Página {activePage.number}
            </h2>

            <button
              onClick={() => {
                const newPanel = {
                  id: crypto.randomUUID(),
                  number: activePage.panels.length + 1,
                  elements: [],
                };

                setScript((prev) => ({
                  ...prev,
                  pages: prev.pages.map((page) =>
                    page.id === activePage.id
                      ? { ...page, panels: [...page.panels, newPanel] }
                      : page
                  ),
                }));
              }}
              className="mb-6 px-4 py-2 bg-[#22c55e] text-black font-bold rounded hover:opacity-80"
            >
              + Adicionar Quadro
            </button>

            <div className="space-y-4">
              {activePage.panels.map((panel) => (
                <div
                  key={panel.id}
                  className="p-4 border border-gray-300 bg-white rounded"
                >
                  <h3 className="text-xl font-bold">Quadro {panel.number}</h3>
                    {/* Botões para adicionar elementos */}
                    <div className="flex gap-2 mb-4">
                        <button
                            onClick={() => addElement(panel.id, "scene")}
                            className="px-3 py-1 bg-black text-white rounded text-sm"
                        >
                            + Cena
                        </button>

                         <button
                            onClick={() => addElement(panel.id, "action")}
                            className="px-3 py-1 bg-black text-white rounded text-sm"
                        >
                            + Ação
                        </button>

                        <button
                            onClick={() => addElement(panel.id, "dialogue")}
                            className="px-3 py-1 bg-black text-white rounded text-sm"
                        >
                            + Diálogo
                        </button>   

                        <button
                            onClick={() => addElement(panel.id, "sfx")}
                            className="px-3 py-1 bg-black text-white rounded text-sm"
                        >
                            + SFX
                        </button>

                    </div>

                    {/* Aqui vamos renderizar os elementos */}
                    <div className="space-y-3">
                        {panel.elements.map( (el, index) => (
                            <div key={index} className="p-3 border border-gray-200 bg-[#f8f8f8] rounded">
                                {el.type === "scene" && (
                                    <>
                                        <p className="font-bold text-gray-600 uppercase">[CENA]</p>
                                        <EditableElement
                                           text = {el.text}
                                           onChange={ (newText) => updateElementText(panel.id, index, newText) }
                                        />
                                    </>
                                )}

                                  {el.type === "action" && (
                                    <>
                                        <p className="font-bold text-gray-600 uppercase">[AÇÂO]</p>
                                        <EditableElement
                                           text = {el.text}
                                           onChange={ (newText) => updateElementText(panel.id, index, newText) }
                                        />
                                    </>
                                )}

                                  {el.type === "dialogue" && (
                                    <DialogueElement 
                                      character= {el.character}
                                      text= {el.text}
                                      onCharacterChange={(newName) => 
                                        updateDialogueCharacter(panel.id, index, newName)
                                      }
                                      onTextChange={(newText) => 
                                        updateElementText(panel.id, index, newText)
                                      }
                                    />
                                )}
                                  {el.type === "sfx" && (
                                    <>
                                        <p className="font-bold text-gray-600 uppercase">[SFX]</p>
                                        <EditableElement
                                           text = {el.text}
                                           onChange={ (newText) => updateElementText(panel.id, index, newText) }
                                        />
                                    </>
                                )}

                            </div>
                        ))}
                    </div>
                </div>
              ))}

              {activePage.panels.length === 0 && (
                <p className="text-gray-500">Nenhum quadro ainda.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

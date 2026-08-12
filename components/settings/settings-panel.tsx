"use client";

import { Monitor, Moon, Sun, Trash2, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "next-themes";
import { useMemo } from "react";
import { useLocalStorageValue, useMounted } from "@/hooks/use-local-storage";
import { deleteLastResult, LAST_RESULT_KEY, parseLastResult, parseSettings, saveSettings, SETTINGS_KEY } from "@/lib/storage";

const themeOptions = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
  { value: "system", label: "Sistema", icon: Monitor },
] as const;

export function SettingsPanel() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const rawSettings = useLocalStorageValue(SETTINGS_KEY);
  const rawResult = useLocalStorageValue(LAST_RESULT_KEY);
  const soundEnabled = useMemo(() => parseSettings(rawSettings).soundEnabled, [rawSettings]);
  const hasResult = useMemo(() => Boolean(parseLastResult(rawResult)), [rawResult]);

  function updateSound(enabled: boolean) {
    saveSettings({ version: 1, soundEnabled: enabled });
  }

  async function clearResult() {
    const Swal = (await import("sweetalert2")).default;
    const decision = await Swal.fire({
      icon: "warning",
      title: "¿Borrar el último resultado?",
      text: "Esta acción elimina la única partida guardada en este dispositivo.",
      showCancelButton: true,
      confirmButtonText: "Sí, borrar",
      cancelButtonText: "Cancelar",
      customClass: { popup: "geo-alert", confirmButton: "geo-alert__button geo-alert__button--error", cancelButton: "geo-alert__cancel" },
      buttonsStyling: false,
    });
    if (decision.isConfirmed) {
      deleteLastResult();
    }
  }

  return (
    <div className="settings-stack">
      <section className="settings-card">
        <div className="settings-card__heading"><div><span className="eyebrow">Apariencia</span><h2>Tema</h2><p>Elige cómo se ve Geo Master en este dispositivo.</p></div></div>
        <div className="theme-options" role="radiogroup" aria-label="Tema de color">
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <button key={value} type="button" role="radio" aria-checked={mounted && theme === value} className={mounted && theme === value ? "is-active" : ""} onClick={() => setTheme(value)}>
              <Icon size={21} /><span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="settings-card settings-row">
        <div className="settings-row__icon">{soundEnabled ? <Volume2 size={23} /> : <VolumeX size={23} />}</div>
        <div className="settings-row__copy"><span className="eyebrow">Partidas</span><h2>Sonido</h2><p>Tonos breves al comprobar una respuesta.</p></div>
        <button type="button" className={`switch${soundEnabled ? " is-on" : ""}`} role="switch" aria-checked={soundEnabled} aria-label="Activar o desactivar sonido" onClick={() => updateSound(!soundEnabled)}><span /></button>
      </section>

      <section className="settings-card settings-row">
        <div className="settings-row__icon settings-row__icon--danger"><Trash2 size={23} /></div>
        <div className="settings-row__copy"><span className="eyebrow">Datos locales</span><h2>Último resultado</h2><p>{hasResult ? "Hay una partida terminada guardada." : "No hay ninguna partida guardada."}</p></div>
        <button type="button" className="button button--danger" disabled={!hasResult} onClick={() => void clearResult()}><Trash2 size={17} /> Borrar</button>
      </section>
    </div>
  );
}

import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export const SUPPORT_TEXT =
  "Problemy zgłaszaj autorowi prototypu w kanale kursu AIPH3. Opisz kroki prowadzące do błędu i podaj adres strony — bez prawdziwych danych osobowych.";

type Props = { children: ReactNode };
type State = { failed: boolean };

/** Replaces a blank page after an unexpected render error. Logs only the error name, never user data. */
export class AppErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("DoRoboty.ai render error:", error.name);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="prototype-section max-w-3xl">
        <div className="prototype-panel space-y-4" role="alert">
          <h1>Coś poszło nie tak</h1>
          <p>
            Ten ekran nie mógł się wyświetlić. Twoje dane scenariusza zostają w tej przeglądarce —
            spróbuj odświeżyć stronę albo wróć na stronę główną.
          </p>
          <p className="text-sm text-muted-foreground">{SUPPORT_TEXT}</p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => window.location.reload()}>Odśwież stronę</Button>
            <Button variant="outline" onClick={() => window.location.assign("#/")}>
              Strona główna
            </Button>
          </div>
        </div>
      </main>
    );
  }
}

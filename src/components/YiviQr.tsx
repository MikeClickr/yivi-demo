import { useEffect, useId } from 'react';
import { startYiviSession, type YiviResult } from '../yivi';

type Props = {
  scenario: string;
  body?: unknown;
  onResult: (result: YiviResult) => void;
  onError?: (error: unknown) => void;
};

/** Yivi-QR-code die zichzelf start zodra hij op de pagina staat. */
export function YiviQr({ scenario, body, onResult, onError }: Props) {
  const id = `yivi-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const abort = startYiviSession(`#${id}`, scenario, { body, onResult, onError });
    return abort;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, scenario, JSON.stringify(body)]);

  return <div id={id} className="yivi-qr" />;
}

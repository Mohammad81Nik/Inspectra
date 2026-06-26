import { useCallback, useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "@xterm/addon-fit";
import "xterm/css/xterm.css";
import { useClear, useFindAllSuspense } from "../../hooks/useLogQueries";
import Button from "@mui/material/Button";
import { useQueryClient } from "@tanstack/react-query";
import { logQueries } from "../../constants/log.queries";
import { SnackbarProvider, useSnackbar } from "notistack";

export default function ListPageComponent() {
  const { data, isRefetching } = useFindAllSuspense();

  const { enqueueSnackbar } = useSnackbar();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useClear();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const lastIdRef = useRef<string | null>(null);

  // --- init terminal once ---
  useEffect(() => {
    if (!containerRef.current) return;

    const term = new Terminal({
      fontSize: 13,
      theme: {
        background: "#0d1117",
      },
      convertEol: true,
      scrollback: 5000,
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    term.open(containerRef.current);
    fitAddon.fit();

    terminalRef.current = term;
    fitAddonRef.current = fitAddon;

    term.writeln("🚀 Log stream initialized...");
    term.writeln("Waiting for logs...\r\n");

    return () => {
      term.dispose();
      terminalRef.current = null;
    };
  }, []);

  useEffect(() => {
    const term = terminalRef.current;
    if (!term || !data.data.length) return;

    if (lastIdRef.current === null) {
      for (const log of data.data) {
        term.writeln(
          `${log.level} ${new Date(log.created_at).toLocaleTimeString()} ${log.message}`,
        );
      }
    } else {
      const lastIdIndex = data.data.findIndex(
        (log) => log.id === lastIdRef.current,
      );

      if (lastIdIndex !== -1) {
        for (const log of data.data.slice(lastIdIndex + 1)) {
          term.writeln(
            `${log.level} ${new Date(log.created_at).toLocaleTimeString()} ${log.message}`,
          );
        }
      }
    }

    lastIdRef.current = data.data[data.data.length - 1].id;
    term.scrollToBottom();
  }, [data.data, isRefetching]);

  const onClear = useCallback(() => {
    mutate(undefined, {
      onSuccess: (data) => {
        enqueueSnackbar({ message: data.message, variant: "success" });

        queryClient.invalidateQueries(logQueries.findAll({}));

        const term = terminalRef.current;

        term?.clear();
      },
    });
  }, [terminalRef, queryClient]);

  return (
    <div className="h-full w-full p-8">
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "500px",
          background: "#0d1117",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      />

      <Button
        variant="contained"
        color="error"
        loading={isPending}
        disabled={isPending}
        onClick={onClear}
      >
        Clear logs
      </Button>
    </div>
  );
}

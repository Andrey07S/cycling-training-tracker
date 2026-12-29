"use client";

import { useMemo, useState } from "react";
import {
  Alert, Button, Card, CardContent, Chip, Container, CssBaseline, MenuItem,
  Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField,
  ThemeProvider, Typography, createTheme,
} from "@mui/material";
import { buildTimeline, summarize } from "../lib/timeline";

const theme = createTheme({
  palette: {
    primary: { main: "#1565c0" },
    secondary: { main: "#ef6c00" },
  },
});

const MODES = [1, 2, 3, 4, 5, 6, 7, 8];

export default function Page() {
  const [total, setTotal] = useState(40);
  const [edge, setEdge] = useState({ minutes: 5, mode: 1, speedMin: 15, speedMax: 19 });
  const [intervals, setIntervals] = useState([
    { minutes: 2, mode: 3, speed: 20 },
    { minutes: 1, mode: 5, speed: 26 },
  ]);

  const timeline = useMemo(
    () => buildTimeline({ total, edge, intervals }),
    [total, edge, intervals]
  );
  const summary = useMemo(() => summarize(timeline), [timeline]);

  const updateInterval = (i, key, value) =>
    setIntervals((list) => list.map((it, idx) => (idx === i ? { ...it, [key]: value } : it)));
  const addInterval = () => setIntervals((l) => [...l, { minutes: 1, mode: 4, speed: 22 }]);
  const removeInterval = (i) => setIntervals((l) => l.filter((_, idx) => idx !== i));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Cycling Trainer Tracker
        </Typography>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6">Session</Typography>
            <TextField
              label="Total time (min)"
              type="number"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              sx={{ mt: 2, maxWidth: 240 }}
            />
          </CardContent>
        </Card>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6">Warm-up & cool-down</Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="Minutes (each end)"
                type="number"
                value={edge.minutes}
                onChange={(e) => setEdge({ ...edge, minutes: e.target.value })}
              />
              <TextField
                select
                label="Mode"
                value={edge.mode}
                onChange={(e) => setEdge({ ...edge, mode: e.target.value })}
                sx={{ minWidth: 110 }}
              >
                {MODES.map((m) => (
                  <MenuItem key={m} value={m}>{m}</MenuItem>
                ))}
              </TextField>
              <TextField
                label="Speed min (km/h)"
                type="number"
                value={edge.speedMin}
                onChange={(e) => setEdge({ ...edge, speedMin: e.target.value })}
              />
              <TextField
                label="Speed max (km/h)"
                type="number"
                value={edge.speedMax}
                onChange={(e) => setEdge({ ...edge, speedMax: e.target.value })}
              />
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Repeating intervals
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              This block repeats in order until the middle part of the session is filled.
            </Typography>

            <Stack spacing={2} sx={{ mt: 2 }}>
              {intervals.map((it, i) => (
                <Stack
                  key={i}
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  alignItems={{ sm: "center" }}
                >
                  <Chip label={`#${i + 1}`} color="secondary" />
                  <TextField
                    label="Minutes"
                    type="number"
                    value={it.minutes}
                    onChange={(e) => updateInterval(i, "minutes", e.target.value)}
                  />
                  <TextField
                    select
                    label="Mode"
                    value={it.mode}
                    onChange={(e) => updateInterval(i, "mode", e.target.value)}
                    sx={{ minWidth: 110 }}
                  >
                    {MODES.map((m) => (
                      <MenuItem key={m} value={m}>{m}</MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    label="Speed (km/h)"
                    type="number"
                    value={it.speed}
                    onChange={(e) => updateInterval(i, "speed", e.target.value)}
                  />
                  <Button color="error" onClick={() => removeInterval(i)}>
                    Remove
                  </Button>
                </Stack>
              ))}
            </Stack>

            <Button variant="outlined" onClick={addInterval} sx={{ mt: 2 }}>
              Add interval
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Plan
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Time (min)</TableCell>
                  <TableCell>Block</TableCell>
                  <TableCell>Mode</TableCell>
                  <TableCell>Speed (km/h)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {timeline.map((r, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{r.start}–{r.end} ({r.end - r.start})</TableCell>
                    <TableCell>{r.label}</TableCell>
                    <TableCell>{r.mode}</TableCell>
                    <TableCell>
                      {r.speedMin === r.speedMax ? r.speedMin : `${r.speedMin}–${r.speedMax}`}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Alert severity="info" sx={{ mt: 2 }}>
              Total: {summary.total} min · Average speed: {summary.avgSpeed} km/h
            </Alert>
          </CardContent>
        </Card>
      </Container>
    </ThemeProvider>
  );
}

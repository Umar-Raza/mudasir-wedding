import type { APIRoute, GetStaticPaths } from 'astro';
import { wedding, type WeddingEvent } from '../../data/wedding';
import { icsContent } from '../../lib/calendar';

// Har event ke liye build par ek .ics file banti hai: /calendar/baraat.ics, /calendar/walima.ics
export const getStaticPaths = (() =>
  wedding.events.map((e) => ({ params: { event: e.key }, props: { e } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const e = (props as { e: WeddingEvent }).e;
  return new Response(icsContent(e), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};

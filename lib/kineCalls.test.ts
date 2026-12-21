import { test } from "node:test";
import assert from "node:assert/strict";
import { CALL_TIMES, callDate, callIcs, callSource, callTime, cleanPhone, openDays, videoRoom, busyRanges } from "./kineCalls.ts";

const at = (iso: string) => Date.parse(iso);

test("jours proposés : ni week-end ni férié, dans l'ordre", () => {
  const days = openDays(at("2026-12-23T20:00:00Z"));
  // Vendredi 25 = Noël ; vendredi 1er janvier trop loin.
  assert.deepEqual(days.map((d) => d.day), ["2026-12-24", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"]);
  assert.ok(days.every((d) => d.slots.length === CALL_TIMES.length));
});

test("heure de Paris, hiver comme été", () => {
  assert.equal(openDays(at("2026-12-23T20:00:00Z"))[0].slots[0], "2026-12-24T11:00:00.000Z");
  assert.equal(openDays(at("2027-07-05T20:00:00Z"))[0].slots[0], "2027-07-06T10:00:00.000Z");
  // Autour du passage à l'heure d'été (dimanche 28 mars 2027, lundi 29 férié).
  assert.equal(openDays(at("2027-03-26T20:00:00Z"))[0].slots[0], "2027-03-30T10:00:00.000Z");
});

test("deux heures de délai, heures prises retirées, jour complet sauté", () => {
  const now = at("2026-12-22T09:45:00Z"); // 10 h 45 à Paris
  assert.equal(callTime(openDays(now)[0].slots[0], "fr"), "13\u00a0h");
  const full = openDays(now)[0].slots.map(at);
  assert.equal(openDays(now, full.slice(0, 1))[0].slots.length, full.length - 1);
  assert.equal(openDays(now, full)[0].day, "2026-12-23");
});

test("libellés français et anglais", () => {
  const iso = "2026-12-22T11:30:00.000Z";
  assert.equal(callTime(iso, "fr"), "12\u00a0h\u00a030");
  assert.equal(callTime(iso, "en"), "12:30\u00a0pm");
  assert.equal(callDate(iso, "fr"), "mardi 22 décembre");
  assert.equal(callDate(iso, "en"), "Tuesday 22 December");
});

test("fichier d'agenda : dix minutes", () => {
  const ics = callIcs("2026-12-22T11:30:00.000Z", "Appel");
  assert.match(ics, /DTSTART:20261222T113000Z\r\nDTEND:20261222T114000Z/);
  assert.doesNotMatch(ics, /LOCATION/);
  assert.match(callIcs("2026-12-22T11:30:00.000Z", "Appel", "https://zoom.us/j/1"), /LOCATION:https:\/\/zoom\.us\/j\/1\r\n/);
});

test("salle vidéo : seulement une adresse https", () => {
  assert.equal(videoRoom(" https://zoom.us/j/1?pwd=a "), "https://zoom.us/j/1?pwd=a");
  for (const bad of [undefined, "", "zoom.us/j/1", "javascript:alert(1)", "https://a b"]) assert.equal(videoRoom(bad), null);
});

test("téléphone et source", () => {
  assert.equal(cleanPhone("06 12 34 56 78"), "0612345678");
  assert.equal(cleanPhone("+33 (0)6.12.34.56.78"), "+33612345678");
  assert.equal(cleanPhone("0032 470 12 34 56"), "+32470123456");
  for (const bad of ["", "06 12", "bonjour", "a@b.fr"]) assert.equal(cleanPhone(bad), null, bad);
  assert.equal(callSource("guide-alternative-physitrack"), "guide-alternative-physitrack");
  for (const bad of [undefined, ["a"], "marie@exemple.fr", "x".repeat(61)]) assert.equal(callSource(bad), "direct");
});

test("agenda : une heure occupée disparaît, le reste non", () => {
  const now = Date.parse("2026-12-21T09:00:00Z");
  const ranges = busyRanges([
    // 12 h 05 – 12 h 20 à Paris : prend 12 h, pas 12 h 30.
    { start: { dateTime: "2026-12-22T12:05:00+01:00" }, end: { dateTime: "2026-12-22T12:20:00+01:00" } },
    // Finit pile à 13 h : 13 h reste libre.
    { start: { dateTime: "2026-12-22T12:50:00+01:00" }, end: { dateTime: "2026-12-22T13:00:00+01:00" } },
    // Journée entière occupée.
    { start: { date: "2026-12-23" }, end: { date: "2026-12-24" } },
    { start: { date: "2026-12-24" }, end: { date: "2026-12-25" }, transparency: "transparent" },
    { start: { date: "2026-12-24" }, end: { date: "2026-12-25" }, status: "cancelled" },
    { start: { date: "2026-12-24" }, end: { date: "2026-12-25" }, attendees: [{ self: true, responseStatus: "declined" }] },
    {},
  ]);
  assert.equal(ranges.length, 3);
  const days = openDays(now, [], ranges);
  const tuesday = days.find((d) => d.day === "2026-12-22")!.slots;
  assert.equal(tuesday.length, 7);
  assert.equal(tuesday[0], "2026-12-22T11:30:00.000Z");
  assert.ok(tuesday.includes("2026-12-22T12:00:00.000Z"));
  assert.equal(days.some((d) => d.day === "2026-12-23"), false);
  assert.equal(days.find((d) => d.day === "2026-12-24")!.slots.length, 8);
});

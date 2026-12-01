import assert from "node:assert/strict";
import test from "node:test";
import { courseSearchEntries, searchItems } from "../lib/search.ts";
import { corsi } from "../data/corsi.ts";
import { libri } from "../data/libri.ts";
import { spettacoli } from "../data/spettacoli.ts";
import { viaggi } from "../data/viaggi.ts";

const items = [
  { title: "Odissea Juke-Box", description: "Un viaggio nel poema omerico" },
  { title: "Shakespeare", description: "Il TEATRO e i suoi personaggi" },
];

test("cerca senza distinzione tra maiuscole e minuscole nel titolo e nella descrizione", () => {
  assert.deepEqual(searchItems(items, " oDISSEA "), [items[0]]);
  assert.deepEqual(searchItems(items, "teatro"), [items[1]]);
});

test("una ricerca vuota o senza corrispondenze non restituisce risultati", () => {
  assert.deepEqual(searchItems(items, "   "), []);
  assert.deepEqual(searchItems(items, "inesistente"), []);
});

test("cerca nei titoli e nelle descrizioni dei libri e degli spettacoli", () => {
  assert.ok(searchItems(libri, "ZATTERA PER ITACA").some((book) => book.id === "una-zattera-per-itaca"));
  assert.ok(searchItems(libri, "palcoscenico").some((book) => book.id === "chiedilo-a-shakespeare"));
  assert.ok(searchItems(spettacoli, "ODISSEA").some((show) => show.id === "odissea-juke-box"));
  assert.ok(searchItems(spettacoli, "poema omerico").some((show) => show.id === "odissea-juke-box"));
});

test("cerca destinazioni e descrizioni dei viaggi letterari", () => {
  assert.ok(searchItems(viaggi, "connemara").some((trip) => trip.title.includes("Irlanda")));
  assert.ok(searchItems(viaggi, "Tolkien").some((trip) => trip.title.includes("Inghilterra")));
});

test("cerca nei dettagli dei corsi e crea link ai rispettivi percorsi", () => {
  const entries = courseSearchEntries([{
    title: "Filosofia e caffè",
    subtitle: "Arte oratoria",
    paragraphs: ["Introduzione al corso."],
    sections: [{ title: "Programma", items: ["Retorica antica"] }],
  }]);

  assert.equal(searchItems(entries, "arte oratoria")[0].href, "/corsi#filosofia-e-caffe");
  assert.equal(searchItems(entries, "retorica antica")[0].href, "/corsi#filosofia-e-caffe");
  const courseIds = courseSearchEntries(corsi).map((course) => course.id);
  assert.equal(new Set(courseIds).size, courseIds.length);
});

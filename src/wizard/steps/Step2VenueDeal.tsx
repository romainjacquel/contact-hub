import React from "react";
import { ScrollView, Text, Pressable, StyleSheet } from "react-native";
import { useFormContext } from "react-hook-form";
import type { DealType, WizardValues } from "../wizardTypes";

const options: Array<{ key: DealType; title: string; subtitle: string }> = [
  { key: "tickets", title: "Tickets & Door Sales", subtitle: "Sell tickets, keep percentage per ticket" },
  { key: "bar_share", title: "Bar Share", subtitle: "Receive percentage of bar sales" },
  { key: "flat_fee", title: "Guaranteed / Flat Fee", subtitle: "Fixed payment, optional revenue split" },
];

export function Step2VenueDeal() {
  const { watch, setValue } = useFormContext<WizardValues>();
  const selected = watch("dealType");

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Venue Deal</Text>
      <Text style={styles.sub}>Step 2 of 3: Select deal type</Text>

      <Text style={styles.question}>How will you earn money from this event?</Text>

      <ScrollView
        contentContainerStyle={{ gap: 12, marginTop: 10 }}
        showsVerticalScrollIndicator={false}
      >
        {options.map((opt) => {
          const active = selected === opt.key;
          return (
            <Pressable
              key={opt.key}
              onPress={() => setValue("dealType", opt.key, { shouldValidate: true })}
              style={[styles.card, active && styles.cardActive]}
            >
              <Text style={styles.cardTitle}>{opt.title}</Text>
              <Text style={styles.cardSub}>{opt.subtitle}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    gap: 10,
    paddingBottom: 24,
  },
  h1: { fontSize: 28, fontWeight: "800" },
  sub: { color: "#6b7280", marginBottom: 10 },
  question: { fontSize: 16, fontWeight: "700" },
  card: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "white",
  },
  cardActive: { borderColor: "#1664ff" },
  cardTitle: { fontWeight: "800", fontSize: 16 },
  cardSub: { color: "#6b7280", marginTop: 4 },
});

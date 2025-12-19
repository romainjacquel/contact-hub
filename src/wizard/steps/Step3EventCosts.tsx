import React from "react";
import { ScrollView, Text, TextInput, StyleSheet, View } from "react-native";
import { Controller, useFormContext } from "react-hook-form";
import type { WizardValues } from "../wizardTypes";

function moneyToNumber(txt: string) {
  const cleaned = txt.replace(",", ".").replace(/[^0-9.]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

export function Step3EventCosts() {
  const { control, watch } = useFormContext<WizardValues>();

  const subtotal =
    (watch("djArtistFee") ?? 0) +
    (watch("staffSecurity") ?? 0) +
    (watch("marketingMedia") ?? 0);

  const pct = watch("contingencyPct") ?? 0;
  const total = subtotal + (subtotal * pct) / 100;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Event Costs</Text>
      <Text style={styles.sub}>Step 3 of 3: Add event costs</Text>

      <Text style={styles.section}>Enter your estimated costs:</Text>

      <Text style={styles.label}>DJ / Artist Fee</Text>
      <Controller
        control={control}
        name="djArtistFee"
        rules={{ min: { value: 0, message: "Must be >= 0" } }}
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value ? String(value) : ""}
            onChangeText={(t) => onChange(moneyToNumber(t))}
            keyboardType="decimal-pad"
            placeholder="1500"
          />
        )}
      />

      <Text style={styles.label}>Staff / Security</Text>
      <Controller
        control={control}
        name="staffSecurity"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value ? String(value) : ""}
            onChangeText={(t) => onChange(moneyToNumber(t))}
            keyboardType="decimal-pad"
            placeholder="300"
          />
        )}
      />

      <Text style={styles.label}>Marketing / Media</Text>
      <Controller
        control={control}
        name="marketingMedia"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value ? String(value) : ""}
            onChangeText={(t) => onChange(moneyToNumber(t))}
            keyboardType="decimal-pad"
            placeholder="250"
          />
        )}
      />

      <Text style={styles.label}>Contingency (%)</Text>
      <Controller
        control={control}
        name="contingencyPct"
        rules={{
          min: { value: 0, message: "0..100" },
          max: { value: 100, message: "0..100" },
        }}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <>
            <TextInput
              style={styles.input}
              value={String(value ?? "")}
              onChangeText={(t) => onChange(Number(t.replace(/[^0-9]/g, "")))}
              keyboardType="number-pad"
              placeholder="10"
            />
            {error?.message ? <Text style={styles.error}>{error.message}</Text> : null}
          </>
        )}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryLine}>Subtotal: {subtotal.toFixed(2)} €</Text>
        <Text style={styles.summaryLine}>Total: {total.toFixed(2)} €</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    gap: 10,
    paddingBottom: 24, // essentiel pour éviter que le bas soit coupé
  },
  h1: { fontSize: 28, fontWeight: "800" },
  sub: { color: "#6b7280", marginBottom: 10 },
  section: { fontSize: 16, fontWeight: "700" },
  label: { fontWeight: "700", marginTop: 6 },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "white",
  },
  error: { color: "#ef4444", marginTop: 4 },
  summary: { marginTop: 10, padding: 12, backgroundColor: "#f9fafb", borderRadius: 10 },
  summaryLine: { fontWeight: "800" },
});

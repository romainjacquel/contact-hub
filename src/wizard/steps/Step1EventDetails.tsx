import React from "react";
import { ScrollView, Text, TextInput, StyleSheet } from "react-native";
import { Controller, useFormContext } from "react-hook-form";
import type { WizardValues } from "../wizardTypes";

export function Step1EventDetails() {
  const { control } = useFormContext<WizardValues>();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Create Event</Text>
      <Text style={styles.sub}>Step 1 of 3: Enter event details</Text>

      <Text style={styles.label}>Venue</Text>
      <Controller
        control={control}
        name="venue"
        rules={{ required: "Venue is required" }}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder="Le Groove: Toulouse"
            />
            {error?.message ? <Text style={styles.error}>{error.message}</Text> : null}
          </>
        )}
      />

      <Text style={styles.label}>Event Name (optional)</Text>
      <Controller
        control={control}
        name="eventName"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value ?? ""}
            onChangeText={onChange}
            placeholder="Club Night"
          />
        )}
      />

      <Text style={styles.label}>Date</Text>
      <Controller
        control={control}
        name="date"
        rules={{ required: "Date is required" }}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              placeholder="2025-12-19"
            />
            {error?.message ? <Text style={styles.error}>{error.message}</Text> : null}
          </>
        )}
      />

      <Text style={styles.label}>Capacity</Text>
      <Controller
        control={control}
        name="capacity"
        rules={{
          required: "Capacity is required",
          min: { value: 1, message: "Capacity must be > 0" },
        }}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <>
            <TextInput
              style={styles.input}
              value={value ? String(value) : ""}
              onChangeText={(t) => onChange(Number(t.replace(/[^0-9]/g, "")))}
              keyboardType="number-pad"
              placeholder="500"
            />
            {error?.message ? <Text style={styles.error}>{error.message}</Text> : null}
          </>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    gap: 10,
    paddingBottom: 24, // important: évite que le dernier champ soit collé en bas
  },
  h1: { fontSize: 28, fontWeight: "800" },
  sub: { color: "#6b7280", marginBottom: 10 },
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
});

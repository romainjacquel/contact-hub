import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { FormProvider, useForm } from "react-hook-form";
import type { WizardValues } from "../wizard/wizardTypes";
import { Step1EventDetails } from "../wizard/steps/Step1EventDetails";
import { Step2VenueDeal } from "../wizard/steps/Step2VenueDeal";
import { Step3EventCosts } from "../wizard/steps/Step3EventCosts";
import { createPdfAndEmail } from "../wizard/pdf";

const TOTAL_STEPS = 3;

export function CreateEventWizardScreen() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<WizardValues>({
    mode: "onChange",
    defaultValues: {
      venue: "",
      eventName: "",
      date: "",
      capacity: 0,
      dealType: "tickets",
      djArtistFee: 0,
      staffSecurity: 0,
      marketingMedia: 0,
      contingencyPct: 10,
    },
  });

  const StepComponent = useMemo(() => {
    if (step === 1) return Step1EventDetails;
    if (step === 2) return Step2VenueDeal;
    return Step3EventCosts;
  }, [step]);

  const fieldsByStep: Record<number, Array<keyof WizardValues>> = {
    1: ["venue", "date", "capacity", "eventName"],
    2: ["dealType"],
    3: ["djArtistFee", "staffSecurity", "marketingMedia", "contingencyPct"],
  };

  async function onSaveAndNext() {
    // 1️⃣ Validation uniquement des champs de l’étape courante
    const isStepValid = await form.trigger(fieldsByStep[step]);
    if (!isStepValid) return;

    // 2️⃣ Étapes intermédiaires
    if (step < TOTAL_STEPS) {
      setStep((s) => (s + 1) as 1 | 2 | 3);
      return;
    }

    // 3️⃣ Dernière étape → validation globale + PDF + email
    const isFormValid = await form.trigger();
    if (!isFormValid) {
      Alert.alert("Erreur", "Merci de corriger les champs avant d’envoyer le PDF.");
      return;
    }

    try {
      setIsSubmitting(true);
      const values = form.getValues();
      const to = "romainjacquel3@gmail.com"

      await createPdfAndEmail(values, to);

      Alert.alert(
        "Email prêt 📧",
        "Le PDF a été généré et attaché à l’email."
      );
    } catch (e: any) {
      Alert.alert(
        "Erreur",
        e?.message ?? "Impossible de générer ou d’envoyer le PDF."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function onBack() {
    if (step > 1 && !isSubmitting) {
      setStep((s) => (s - 1) as 1 | 2 | 3);
    }
  }

  return (
    <FormProvider {...form}>
      <View style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            disabled={step === 1 || isSubmitting}
            style={[
              styles.backBtn,
              (step === 1 || isSubmitting) && styles.backDisabled,
            ]}
          >
            <Text style={styles.backTxt}>←</Text>
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.stepTxt}>
              Step {step} of {TOTAL_STEPS}
            </Text>
            <View style={styles.dots}>
              {[1, 2, 3].map((i) => (
                <View
                  key={i}
                  style={[styles.dot, i <= step && styles.dotActive]}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.card}>
          <StepComponent />
        </View>

        {/* Footer button */}
        <Pressable
          style={[styles.primaryBtn, isSubmitting && styles.primaryBtnDisabled]}
          onPress={onSaveAndNext}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.primaryBtnTxt}>
              {step < 3 ? "Save & Next" : "Envoyer le PDF par email"}
            </Text>
          )}
        </Pressable>
      </View>
    </FormProvider>
  );
}


export const styles = StyleSheet.create({
  /* ===== PAGE ===== */
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f3f4f6",
    gap: 12,
  },

  /* ===== HEADER ===== */
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  backDisabled: {
    opacity: 0.4,
  },

  backTxt: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
  },

  stepTxt: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },

  dots: {
    flexDirection: "row",
    gap: 6,
    marginTop: 6,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#d1d5db",
  },

  dotActive: {
    backgroundColor: "#2563eb",
  },

  /* ===== CARD (CONTENT) ===== */
  card: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",

    // léger relief
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },

  /* ===== PRIMARY BUTTON ===== */
  primaryBtn: {
    height: 56,
    borderRadius: 14,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },

  primaryBtnDisabled: {
    opacity: 0.6,
  },

  primaryBtnTxt: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.3,
  },
});
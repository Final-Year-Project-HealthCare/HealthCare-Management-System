"use client"

import React, { useEffect, useState } from "react"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Form } from "./ui/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"

import { z } from "zod"
import { PatientFormSchema } from "@/lib/schema"
import CustomInput from "./custom-input"

import { GENDER, MARITAL_STATUS, RELATION } from "@/lib"

import { toast } from "sonner"

import { createNewPatient, updatePatient } from "@/app/actions/patient"
import type  {Patient}  from "@prisma/client"

interface DataProps {
  data?: Patient
  type: "create" | "update"
}

const NewPatient = ({ data, type }: DataProps) => {
  const { user } = useUser()
  const router = useRouter()

  const [loading, setLoading] = useState(false)

  const userData = {
    first_name: user?.firstName || "",
    last_name: user?.lastName || "",
    email: user?.emailAddresses?.[0]?.emailAddress || "",
    phone: user?.phoneNumbers?.[0]?.phoneNumber || "",
  }

  const userId = user?.id;

  const form = useForm<z.infer<typeof PatientFormSchema>>({
  resolver: zodResolver(PatientFormSchema),
  defaultValues: {
    ...userData,
    address: "",
    date_of_birth: new Date(),
    gender: "MALE",
    marital_status: "single",
    emergency_contact_name: "",
    emergency_contact_number: "",
    relation: "mother",
    blood_group: "",
    allergies: "",
    medical_conditions: "",
    insurance_number: "",
    insurance_provider: "",
    medical_history: "",
    privacy_consent: false,
    service_consent: false,
    medical_consent: false,
  },
})

 const onSubmit: SubmitHandler<z.infer<typeof PatientFormSchema>>=async(
  values
 )=> {
    setLoading(true);

    const res =
      type === "create"
        ? await createNewPatient(values, userId!)
        : await updatePatient(values, userId!)

    setLoading(false)

    if (res?.success) {
      toast.success(res.msg);
      form.reset();
      router.push("/patient");
    } else {
      console.log(res);
      toast.error(res?.msg || "Failed to save patient");
    }
  }

  useEffect(() => {
    if (type === "create") {
      form.reset({ ...form.getValues(), ...userData })
    }

    if (type === "update" && data) {
      form.reset({
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone: data.phone,
        date_of_birth: new Date(data.date_of_birth),
        gender: data.gender,
        marital_status: data.marital_status as
          | "married"
          | "single"
          | "divorced"
          | "widowed",
        address: data.address,
        emergency_contact_name: data.emergency_contact_name,
        emergency_contact_number: data.emergency_contact_number,
        relation: data.relation as
          | "mother"
          | "father"
          | "husband"
          | "wife"
          | "other",
        blood_group: data.blood_group || "",
        allergies: data.allergies || "",
        medical_conditions: data.medical_conditions || "",
        medical_history: data.medical_history || "",
        insurance_number: data.insurance_number || "",
        insurance_provider: data.insurance_provider || "",
        medical_consent: data.medical_consent,
        privacy_consent: data.privacy_consent,
        service_consent: data.service_consent,
      })
    }
  }, [user, data, type])

  return (
    <Card className="max-w-6xl w-full p-4">
      <CardHeader>
        <CardTitle>Patient Registration</CardTitle>
        <CardDescription>
          Please provide all the information to register as a patient.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 mt-5"
          >
            <h3 className="text-lg font-semibold">Personal Information</h3>

            <div className="flex flex-col lg:flex-row gap-4">
              <CustomInput
                type="input"
                control={form.control}
                name="first_name"
                label="First Name"
                placeholder="First Name"
              />

              <CustomInput
                type="input"
                control={form.control}
                name="last_name"
                label="Last Name"
                placeholder="Last Name"
              />

              <CustomInput
                type="input"
                control={form.control}
                name="email"
                label="Email Address"
                placeholder="Email"
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-4">
              <CustomInput
                type="select"
                control={form.control}
                name="gender"
                label="Gender"
                placeholder="Select gender"
                selectList={GENDER}
              />

              <CustomInput
                type="input"
                control={form.control}
                name="date_of_birth"
                label="Date of Birth"
                inputType="date"
                placeholder="Enter DOB"
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-4">
              <CustomInput
                type="input"
                control={form.control}
                name="phone"
                label="Phone Number"
                placeholder="Enter phone number"
              />

              <CustomInput
                type="select"
                control={form.control}
                name="marital_status"
                label="Marital Status"
                placeholder="Select marital status"
                selectList={MARITAL_STATUS}
              />
            </div>

            <CustomInput
              type="input"
              control={form.control}
              name="address"
              label="Address"
              placeholder="Enter address"
            />

            <h3 className="text-lg font-semibold">Family Information</h3>

            <CustomInput
              type="input"
              control={form.control}
              name="emergency_contact_name"
              label="Emergency Contact Name"
              placeholder="Enter contact name"
            />

            <CustomInput
              type="input"
              control={form.control}
              name="emergency_contact_number"
              label="Emergency Contact Number"
              placeholder="Enter phone number"
            />

            <CustomInput
              type="select"
              control={form.control}
              name="relation"
              label="Relation"
              placeholder="Select relation"
              selectList={RELATION}
            />

            <h3 className="text-lg font-semibold">Medical Information</h3>

            <CustomInput
              type="input"
              control={form.control}
              name="blood_group"
              label="Blood Group"
              placeholder="Enter blood group"
            />

            <CustomInput
              type="input"
              control={form.control}
              name="allergies"
              label="Allergies"
              placeholder="Enter allergies"
            />

            <CustomInput
              type="input"
              control={form.control}
              name="medical_conditions"
              label="Medical Conditions"
              placeholder="Medical conditions"
            />

            <CustomInput
              type="input"
              control={form.control}
              name="medical_history"
              label="Medical History"
              placeholder="Medical history"
            />

            <div className="flex flex-col lg:flex-row gap-4">
              <CustomInput
                type="input"
                control={form.control}
                name="insurance_provider"
                label="Insurance Provider"
                placeholder="Insurance provider"
              />

              <CustomInput
                type="input"
                control={form.control}
                name="insurance_number"
                label="Insurance Number"
                placeholder="Insurance number"
              />
            </div>
            <h3 className="text-lg font-semibold">
              Consent Information
            </h3>

            <div className="space-y-3">
              <CustomInput
                type="checkbox"
                control={form.control}
                name="privacy_consent"
                label="I agree to privacy policy"
              />

              <CustomInput
                type="checkbox"
                control={form.control}
                name="service_consent"
                label="I agree to terms of service"
              />

              <CustomInput
                type="checkbox"
                control={form.control}
                name="medical_consent"
                label="I agree to medical treatment terms"
              />
            </div>

            <Button
              disabled={loading}
              type="submit"
              className="w-full md:w-fit px-6"
            >
              {type === "create" ? "Submit" : "Update"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default NewPatient
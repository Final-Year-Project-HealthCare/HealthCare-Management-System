"use client";

import { Doctor, Patient } from "@prisma/client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { generateTimes } from "@/utils";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppointmentSchema } from "@/lib/schema";
import z from "zod";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

import { Button } from "../ui/button";
import { UserPen } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";

import ProfileImage from "../ui/profile-image";
import CustomInput from "../custom-input";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "../ui/select";
import { toast } from "sonner";
import { createNewAppointment } from "@/app/actions/appointment";

const TYPES = [
  { label: "General Consultation", value: "General Consultation" },
  { label: "General Checkup", value: "General Checkup" },
  { label: "Antenatal", value: "Antenatal" },
  { label: "Maternity", value: "Maternity" },
  { label: "Lab Test", value: "Lab Test" },
  { label: "ANT", value: "ANT" },
];

export const BookAppointment = ({
  data,
  doctors,
  userInfo,
}: {
  data: Patient;
  doctors: Doctor[];
  userInfo: {
    firstName?: string | null;
    lastName?: string | null;
  };
}) => {
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const [physicians] = useState<Doctor[] | undefined>(doctors);

  const appointmentTimes = generateTimes(8, 17, 30);

  const patientName = `${data?.first_name || userInfo?.firstName || ""} ${
    data?.last_name || userInfo?.lastName || ""
  }`;

  const form = useForm<z.infer<typeof AppointmentSchema>>({
    resolver: zodResolver(AppointmentSchema),
    defaultValues: {
      doctor_id: "",
      appointment_date: "",
      time: "",
      type: "",
      note: "",
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof AppointmentSchema>> = async(
    values
  ) => {
    try {
        setIsSubmitting(true);
        console.log("FORM VALUES:", values);
        const newData = {
  ...values,
  appointment_date: values.appointment_date,
  patient_id: data?.id!,
};
        console.log("NEW DATA:", newData);
        const res=await createNewAppointment(newData);
         console.log("RESPONSE:", res)
        if(res?.success){
            toast.success("Appointment created successfully");
            form.reset({});
            router.refresh();
        } else {
            toast.error(res?.msg || "Something went wrong");
        }
    } catch (error) {
        console.log(error)
        toast.error("Something went wrong. Please try again later")  
    } finally{
        setIsSubmitting(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="w-full flex items-center gap-2 justify-start text-sm font-light bg-blue-600 text-white"
        >
          <UserPen size={16} />
          Book Appointment
        </Button>
      </SheetTrigger>

      <SheetContent className="rounded-xl rounded-r-2xl md:h-[95%] md:top-[2.5%] md:right-[1%] w-full">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <span>Loading</span>
          </div>
        ) : (
          <div className="h-full overflow-y-auto p-4">
            <SheetHeader>
              <SheetTitle>Book Appointment</SheetTitle>
            </SheetHeader>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8 mt-5 2xl:mt-10"
              >
                {/* Patient Info */}
                <div className="w-full rounded-md border border-input bg-background px-3 py-1 flex items-center gap-4">
                  <ProfileImage
                    url={data?.img!}
                    name={patientName}
                    className="size-16 border border-input"
                  />

                  <div>
                    <p className="font-semibold text-lg">{patientName}</p>

                    <span className="text-sm text-gray-500 capitalize">
                      {data?.gender
                        ? data.gender.toLowerCase()
                        : "not specified"}
                    </span>
                  </div>
                </div>

                {/* Appointment Type */}
                <CustomInput
                  type="select"
                  selectList={TYPES}
                  control={form.control}
                  name="type"
                  label="Appointment Type"
                  placeholder="Select an appointment type"
                />

                {/* Doctor Select */}
                <FormField
                  control={form.control}
                  name="doctor_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Physicians</FormLabel>

                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a physician" />
                          </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                          {physicians?.map((doctor) => (
                            <SelectItem
                              key={doctor.id}
                              value={doctor.id}
                              className="p-2"
                            >
                              <div className="flex flex-row gap-2 p-2">
                                <ProfileImage
                                  url={doctor?.img!}
                                  name={doctor?.name}
                                  textClassName="text-black"
                                />

                                <div>
                                  <p className="font-medium text-start">
                                    {doctor.name}
                                  </p>

                                  <span className="text-sm text-gray-600">
                                    {doctor?.specialization}
                                  </span>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center gap-2">
                    <CustomInput
                    type="input"
                    control={form.control}
                    name="appointment_date"
                    placeholder=""
                    label="Date"
                    inputType="date"/>

                    <CustomInput
                    type="select"
                    control={form.control}
                    name="time"
                    placeholder="Select time"
                    label="time"
                    selectList={appointmentTimes}/>
                </div>

                  <CustomInput
                    type="textarea"
                    control={form.control}
                    name="note"
                    placeholder="Additional note"
                    label="Additional note"
                    />

                    <Button
                    disabled={isSubmitting}
                    type="submit"
                    className="bg-blue-600 w-full"
                    >
                        Submit
                    </Button>
              </form>
            </Form>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
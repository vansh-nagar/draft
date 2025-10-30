import React from "react";
import prisma from "@/lib/prisma";

const page = async () => {
  const count = await prisma.user.count();
  return <div>There are {count} users in the database.</div>;
};

export default page;

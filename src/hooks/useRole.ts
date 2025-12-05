"use client";
import { useState, useEffect } from "react";
import { Roles } from "@/types/globals";
import { checkRole } from "@/utils/roles";

export const useRole = (roleToCheck: Roles) => {
  const [hasRole, setHasRole] = useState(false);

  useEffect(() => {
    const fetchRole = async () => {
      const result = await checkRole(roleToCheck);
      setHasRole(result);
    };

    fetchRole();
  }, [roleToCheck]);

  return hasRole ? "admin" : "user";
};

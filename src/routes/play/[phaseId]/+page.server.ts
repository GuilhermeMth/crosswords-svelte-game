import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ params }) => {
  const phaseId = parseInt(params.phaseId, 10);

  // Validar se fase é válida (1-5)
  if (isNaN(phaseId) || phaseId < 1 || phaseId > 5) {
    throw error(404, "Phase not found");
  }

  return {
    phaseId,
  };
};

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export interface Politician {
  id: string;
  name: string;
  party: string;
  promises?: PromiseEntity[];
}

export interface PromiseEntity {
  id: number;
  politician_id: string;
  description: string;
  date_announced: string;
  status: "ยังไม่เริ่ม" | "กำลังดำเนินการ" | "เงียบหาย";
  politician?: Politician;
  updates?: PromiseUpdate[];
}

export interface PromiseUpdate {
  id: number;
  promise_id: number;
  update_date: string;
  description: string;
}

export async function fetchPromises(): Promise<PromiseEntity[]> {
  const res = await fetch(`${API_URL}/promises`);
  if (!res.ok) throw new Error("Failed to fetch promises");
  return res.json();
}

export async function fetchPromise(id: number): Promise<PromiseEntity> {
  const res = await fetch(`${API_URL}/promises/${id}`);
  if (!res.ok) throw new Error("Failed to fetch promise");
  return res.json();
}

export async function fetchPolitician(id: string): Promise<Politician> {
  const res = await fetch(`${API_URL}/politicians/${id}`);
  if (!res.ok) throw new Error("Failed to fetch politician");
  return res.json();
}

export async function createUpdate(
  promiseId: number,
  data: { update_date: string; description: string; status?: string },
) {
  const res = await fetch(`${API_URL}/promises/${promiseId}/updates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create update");
  return res.json();
}

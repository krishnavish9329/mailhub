import api from "./axios";

export interface ConnectMailboxPayload {
  providerSlug: string;
  emailAddress: string;
  appPassword: string;
  displayName: string;
  label: "Personal" | "Work";
}

export interface UpdateMailboxPayload {
  displayName?: string;
  label?: "Personal" | "Work";
}

export interface MailboxItem {
  id: string;
  providerSlug?: string;
  emailAddress: string;
  displayName: string;
  label: "Personal" | "Work" | string;
  isVerified?: boolean;
  status?: string;
}

export const mailboxApi = {
  getMailboxes: async (): Promise<MailboxItem[]> => {
    const { data } = await api.get("/mailboxes");
    return Array.isArray(data) ? data : data?.data || data?.mailboxes || [];
  },

  connectMailbox: async (payload: ConnectMailboxPayload) => {
    const { data } = await api.post("/mailboxes", payload);
    return data;
  },

  verifyMailbox: async (mailboxId: string) => {
    const { data } = await api.post(`/mailboxes/${mailboxId}/verify`);
    return data;
  },

  updateMailbox: async (mailboxId: string, payload: UpdateMailboxPayload) => {
    const { data } = await api.patch(`/mailboxes/${mailboxId}`, payload);
    return data;
  },

  deleteMailbox: async (mailboxId: string) => {
    const { data } = await api.delete(`/mailboxes/${mailboxId}`);
    return data;
  },
};

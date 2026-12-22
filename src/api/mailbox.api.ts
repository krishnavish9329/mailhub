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

  getFolders: async (mailboxId: string) => {
    const { data } = await api.get(`/mailboxes/${mailboxId}/folders`);
    return Array.isArray(data) ? data : data?.data || data?.folders || [];
  },

  getEmails: async (
    mailboxId: string,
    folder: string = "INBOX",
    limit: number = 25
  ) => {
    const { data } = await api.get(`/mailboxes/${mailboxId}/emails`, {
      params: { limit, folder },
    });
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data?.items)) return data.data.items;
    if (Array.isArray(data?.data)) return data.data;
    return data?.items || data?.emails || data?.messages || [];
  },

  getEmailById: async (
    emailId: string,
    blockRemoteImages: boolean = false
  ) => {
    const { data } = await api.get(`/emails/${emailId}`, {
      params: { blockRemoteImages },
    });
    return data?.data || data;
  },

  updateEmail: async (
    emailId: string,
    payload: { isRead?: boolean; isStarred?: boolean }
  ) => {
    const { data } = await api.patch(`/emails/${emailId}`, payload);
    return data;
  },

  deleteEmail: async (emailId: string) => {
    const { data } = await api.delete(`/emails/${emailId}`);
    return data;
  },
};

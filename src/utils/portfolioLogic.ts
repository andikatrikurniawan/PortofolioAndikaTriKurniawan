import type {
  CertificateCategory,
  CertificateItem,
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  SkillCategory,
  SkillItem
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  organization?: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface ContactSubmissionResponse {
  success: boolean;
  referenceId: string;
  submittedAt: string;
  senderName: string;
  senderEmail: string;
  organization?: string;
  topic: string;
  recipientEmail?: string;
  deliveryChannel?: string;
}

export interface SubmitContactMessageOptions {
  recipientEmail: string;
  recipientName?: string;
  values: ContactFormValues;
  accessKey?: string;
  endpoint?: string;
  fetchImpl?: typeof fetch;
  now?: Date;
}

export function shouldSkipSplash(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function filterProjects(
  projects: ProjectItem[],
  category: 'Semua' | ProjectCategory,
  status: 'Semua' | ProjectStatus,
  query: string
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'Semua' || project.category === category;
    const matchesStatus = status === 'Semua' || project.status === status;
    if (!matchesCategory || !matchesStatus) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.summary,
      project.category,
      project.status,
      ...project.technologies
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterSkills(
  skills: SkillItem[],
  category: 'Semua' | SkillCategory
): SkillItem[] {
  if (category === 'Semua') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterCertificates(
  certificates: CertificateItem[],
  category: 'Semua' | CertificateCategory
): CertificateItem[] {
  if (category === 'Semua') {
    return certificates;
  }
  return certificates.filter((cert) => cert.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Pesan minimal 10 karakter agar konteks keperluan jelas.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = `[Portofolio] ${values.topic} — ${values.name.trim()}`;
  const trimmedOrg = values.organization?.trim();
  const bodyLines = [
    `Halo ${'Andika'},`,
    '',
    `Nama: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`
  ];

  if (trimmedOrg) {
    bodyLines.push(`Organisasi: ${trimmedOrg}`);
  }

  bodyLines.push(`Keperluan: ${values.topic}`, '', 'Pesan:', values.message.trim());

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function getAdjacentProjects(
  projects: ProjectItem[],
  currentId: string
): { previous: ProjectItem | null; next: ProjectItem | null } {
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null
  };
}

export function shouldShowScrollToTop(heroBottom: number, headerHeight = 64): boolean {
  return heroBottom <= headerHeight;
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  const ratio = (scrollY / maxScroll) * 100;
  return Math.min(100, Math.max(0, ratio));
}

export function createContactReferenceId(now = new Date()): string {
  const year = now.getFullYear();
  const stamp = String(now.getTime()).slice(-6);
  return `MSG-${year}-${stamp}`;
}

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function resolveContactEndpoint(customEndpoint?: string): string {
  const override = customEndpoint?.trim();
  return override || WEB3FORMS_ENDPOINT;
}

export function isValidWeb3FormsKey(accessKey?: string): accessKey is string {
  const trimmed = accessKey?.trim() ?? '';
  return (
    trimmed.length > 0 &&
    trimmed !== 'YOUR_WEB3FORMS_ACCESS_KEY' &&
    trimmed !== 'ISI_ACCESS_KEY_WEB3FORMS_ANDA'
  );
}

/**
 * Sends a validated contact form payload directly to the portfolio owner's email
 * via the Web3Forms API.
 */
export async function submitContactMessage({
  recipientEmail,
  recipientName = 'Andika Tri Kurniawan',
  values,
  accessKey,
  endpoint,
  fetchImpl = fetch,
  now = new Date()
}: SubmitContactMessageOptions): Promise<ContactSubmissionResponse> {
  const validation = validateContactForm(values);
  if (!validation.valid) {
    throw new Error('Data formulir kontak belum valid.');
  }

  const trimmedRecipient = recipientEmail.trim();
  if (!isValidWeb3FormsKey(accessKey)) {
    throw new Error(
      `Access Key Web3Forms belum diatur. Buat Access Key gratis di https://web3forms.com menggunakan email ${trimmedRecipient}, lalu isi VITE_WEB3FORMS_ACCESS_KEY di file .env.local dan restart server dev.`
    );
  }

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedOrg = values.organization?.trim();
  const trimmedMessage = values.message.trim();
  const referenceId = createContactReferenceId(now);
  const targetEndpoint = resolveContactEndpoint(endpoint);

  let response: Response;
  try {
    response = await fetchImpl(targetEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        subject: `[Portofolio] ${values.topic} — ${trimmedName} (${referenceId})`,
        from_name: `Portofolio ${recipientName}`,
        name: trimmedName,
        email: trimmedEmail,
        replyto: trimmedEmail,
        organization: trimmedOrg || 'Individu / Tidak dicantumkan',
        topic: values.topic,
        message: trimmedMessage,
        referenceId,
        botcheck: ''
      })
    });
  } catch {
    throw new Error(
      `Tidak dapat terhubung ke layanan pengiriman email. Periksa koneksi internet Anda atau kirim langsung melalui aplikasi email ke ${trimmedRecipient}.`
    );
  }

  let data: { success?: boolean; message?: string } | null = null;
  try {
    data = (await response.json()) as { success?: boolean; message?: string };
  } catch {
    data = null;
  }

  if (!response.ok || data?.success !== true) {
    const serverMessage = typeof data?.message === 'string' ? data.message : '';
    throw new Error(
      serverMessage ||
        `Pengiriman email gagal diproses (status ${response.status}). Silakan coba lagi atau gunakan aplikasi email Anda.`
    );
  }

  return {
    success: true,
    referenceId,
    submittedAt: now.toISOString(),
    senderName: trimmedName,
    senderEmail: trimmedEmail,
    organization: trimmedOrg ? trimmedOrg : undefined,
    topic: values.topic,
    recipientEmail: trimmedRecipient,
    deliveryChannel: 'Terkirim ke Email Pribadi'
  };
}

export async function simulateContactSubmission(
  values: ContactFormValues,
  delayMs = 800
): Promise<ContactSubmissionResponse> {
  const validation = validateContactForm(values);
  if (!validation.valid) {
    throw new Error('Data formulir kontak belum valid.');
  }

  if (delayMs > 0) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, delayMs);
    });
  }

  const now = new Date();
  const trimmedOrg = values.organization?.trim();

  return {
    success: true,
    referenceId: createContactReferenceId(now),
    submittedAt: now.toISOString(),
    senderName: values.name.trim(),
    senderEmail: values.email.trim(),
    organization: trimmedOrg ? trimmedOrg : undefined,
    topic: values.topic
  };
}

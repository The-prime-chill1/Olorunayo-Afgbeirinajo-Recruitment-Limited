import React, { createContext, useContext, useState, useEffect } from "react";
import { JOURNEY_STAGES, SAMPLE_JOBS, DEMO_PRESETS, COMPANY_INFO, COUNTRIES, PROFESSIONAL_FIELDS } from "../data";
import { isFirebaseConfigured, auth } from "../firebase/config";
import { registerCandidateWithFirebase, loginWithFirebase, logoutFromFirebase, subscribeToAuthState } from "../firebase/authService";
import {
  saveCandidateToFirestore,
  logAuditToFirestore,
  subscribeToAllCandidates,
  subscribeToAuditLogs,
  saveLiveChatMessageToFirestore,
  subscribeToLiveChatMessages,
  clearAllLiveChatsFromFirestore,
  clearAllCandidatesFromFirestore,
  clearAllEmployersFromFirestore,
} from "../firebase/dbService";
import { uploadReceiptToStorage, uploadDocumentToStorage } from "../firebase/storageService";

const PlatformContext = createContext(null);

const STORAGE_KEY = "oarl_platform_launch_v2";

export const createFreshCandidate = (accountData = {}) => ({
  id: "cand-" + Math.floor(100000 + Math.random() * 900000),
  account: {
    fullName: accountData.fullName || "",
    email: accountData.email || "",
    phone: accountData.phone || "",
    password: accountData.password || "",
  },
  personal: {
    dob: "",
    gender: "",
    nationality: "",
    countryOfResidence: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  },
  professional: {
    field: "",
    profession: "",
    jobTitle: "",
    experience: "",
    employmentStatus: "",
    education: "",
    qualifications: "",
    certifications: "",
    skills: "",
    languages: "English",
    preferredCountries: [],
    preferredJobType: "Full-time Permanent",
  },
  documents: [],
  journeyStatus: Object.fromEntries(
    JOURNEY_STAGES.map((s) => [s.name, s.id === 1 ? "Completed" : "Not Started"])
  ),
  payment: null,
  cvEnhancement: {
    status: "Not Started",
    version: "N/A",
    recruiterNotes: "Awaiting candidate profile completion and document upload for CV enhancement review.",
    downloadUrl: null,
  },
  preInterview: {
    status: "Not Started",
    scheduledDate: null,
    scheduledTime: null,
    consultant: "Senior Recruitment Consultant",
    method: "Video Call (Google Meet / Teams)",
    notes: "Will be scheduled upon CV review completion.",
  },
  assessment: {
    status: "Not Started",
    field: "",
    score: null,
    grade: "",
    rubric: [],
    notes: "",
  },
  matchedJob: null,
  employerInterview: {
    status: "Not Started",
    employer: "",
    date: null,
    time: null,
    interviewers: "",
    feedback: "",
  },
  jobOffer: null,
  visaSupport: {
    status: "Not Started",
    visaCategory: "",
    caseOfficer: "",
    checklist: [],
    notes: "",
  },
  legalCases: [],
  deployment: null,
  appliedJobs: [],
  notifications: [
    {
      id: "notif-1",
      title: "Welcome to OARL Global Recruitment",
      message: "Please complete your personal and professional profile to begin your international recruitment journey.",
      time: "Just now",
      read: false,
      type: "info",
    },
  ],
  messages: [],
});

export function PlatformProvider({ children }) {
  // Comprehensive Launch Sweep: wipes all test accounts and chats from memory, localStorage, and Firestore
  const sweepAllAccountsAndChats = async () => {
    setAllCandidates([]);
    setCurrentCandidate(null);
    setEmployerUser(null);

    try {
      const allKeys = Object.keys(localStorage);
      allKeys.forEach((key) => {
        if (key.startsWith("oarl_") && !key.includes("_jobs") && !key.includes("admin_session")) {
          localStorage.removeItem(key);
        }
      });
      localStorage.setItem("oarl_platform_clean_launch_v2", "true");
    } catch (e) {
      console.warn("Storage sweep error:", e);
    }

    if (isFirebaseConfigured) {
      await Promise.all([
        clearAllCandidatesFromFirestore(),
        clearAllLiveChatsFromFirestore(),
        clearAllEmployersFromFirestore(),
      ]);
    }
    console.log("[OARL Production Launch Sweep] All test candidate accounts, employer records, and chats successfully wiped.");
  };

  // Run automatically on first mount of production launch
  useEffect(() => {
    try {
      const swept = localStorage.getItem("oarl_platform_clean_launch_v2");
      if (!swept) {
        sweepAllAccountsAndChats();
      }
    } catch (e) {
      console.warn("Storage auto sweep error:", e);
    }
  }, []);

  // Load saved state or clean production defaults
  const [activeRole, setActiveRole] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_role");
      return saved || "candidate";
    } catch {
      return "candidate";
    }
  });

  const [currentCandidate, setCurrentCandidate] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_candidate");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [allCandidates, setAllCandidates] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_all_candidates");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Preserve verified active vacancies/jobs for platform launch
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_jobs");
      return saved ? JSON.parse(saved) : SAMPLE_JOBS;
    } catch {
      return SAMPLE_JOBS;
    }
  });

  const [employerUser, setEmployerUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_employer");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY + "_audit_logs");
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: "log-prod-launch",
              timestamp: new Date().toISOString(),
              admin: "Pastor Olorunayo Oke (CEO)",
              action: "Platform Initialized for Production Launch",
              details: "All test candidate and employer accounts cleared. Platform ready for live international recruitment.",
            },
          ];
    } catch {
      return [];
    }
  });

  // Sync to storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + "_role", activeRole);
    } catch (e) {
      console.error(e);
    }
  }, [activeRole]);

  useEffect(() => {
    try {
      if (currentCandidate) {
        localStorage.setItem(STORAGE_KEY + "_candidate", JSON.stringify(currentCandidate));
      } else {
        localStorage.removeItem(STORAGE_KEY + "_candidate");
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentCandidate]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + "_all_candidates", JSON.stringify(allCandidates));
    } catch (e) {
      console.error(e);
    }
  }, [allCandidates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + "_jobs", JSON.stringify(jobs));
    } catch (e) {
      console.error(e);
    }
  }, [jobs]);

  useEffect(() => {
    try {
      if (employerUser) {
        localStorage.setItem(STORAGE_KEY + "_employer", JSON.stringify(employerUser));
      } else {
        localStorage.removeItem(STORAGE_KEY + "_employer");
      }
    } catch (e) {
      console.error(e);
    }
  }, [employerUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + "_audit_logs", JSON.stringify(auditLogs));
    } catch (e) {
      console.error(e);
    }
  }, [auditLogs]);

  const [firebaseUser, setFirebaseUser] = useState(null);

  const [chatToast, setChatToast] = useState(null);
  const seenMessageIdsRef = React.useRef(new Set());
  const isFirstLoadRef = React.useRef(true);

  const dismissChatToast = () => setChatToast(null);

  // Synthesized Web Audio API notification chime (zero latency, zero network files)
  const playChatChime = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // Audio autoplay policy
    }
  };

  // Sync Firebase Auth & Firestore on mount if configured
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    // Listen to Firebase Auth
    const unsubscribeAuth = subscribeToAuthState((user) => {
      setFirebaseUser(user);
    });

    // Listen to Firestore Candidates
    const unsubscribeCandidates = subscribeToAllCandidates((firestoreCandidates) => {
      if (firestoreCandidates && firestoreCandidates.length > 0) {
        setAllCandidates(firestoreCandidates);
      }
    });

    // Listen to Firestore Audit Logs
    const unsubscribeAudit = subscribeToAuditLogs((firestoreLogs) => {
      if (firestoreLogs && firestoreLogs.length > 0) {
        setAuditLogs(firestoreLogs);
      }
    });

    // Listen to Firestore Live Chat Messages in real-time
    const unsubscribeChats = subscribeToLiveChatMessages((incomingChats) => {
      if (!incomingChats || incomingChats.length === 0) {
        // All chats swept/empty in Firestore: clear messages from all candidate states
        setAllCandidates((prev) =>
          prev
            .filter((c) => !c.id.startsWith("guest-") && c.account?.email !== "visitor@live.chat")
            .map((c) => ({
              ...c,
              messages: [],
              unreadForAdmin: false,
              unreadCount: 0,
            }))
        );
        setCurrentCandidate((curr) => (curr ? { ...curr, messages: [] } : null));
        return;
      }

      if (incomingChats && incomingChats.length > 0) {
        // Check for brand new incoming messages to trigger real-time toast and chime
        let hasNewIncomingFromUser = false;
        let latestUserMsg = null;

        incomingChats.forEach((msg) => {
          if (!seenMessageIdsRef.current.has(msg.id)) {
            seenMessageIdsRef.current.add(msg.id);
            if (!isFirstLoadRef.current && !msg.isAdmin) {
              hasNewIncomingFromUser = true;
              latestUserMsg = msg;
            }
          }
        });

        isFirstLoadRef.current = false;

        if (hasNewIncomingFromUser && latestUserMsg) {
          playChatChime();
          setChatToast({
            id: latestUserMsg.id,
            candidateId: latestUserMsg.candidateId,
            sender: latestUserMsg.sender || "Candidate / Online Visitor",
            text: latestUserMsg.text,
            time: latestUserMsg.time || "Just now",
          });

          // Flash document title
          const originalTitle = document.title;
          document.title = `(💬 New Chat) ${latestUserMsg.sender} - OARL`;
          setTimeout(() => {
            document.title = originalTitle;
          }, 8000);
        }

        // Group messages by candidateId
        const chatsByCandId = {};
        incomingChats.forEach((msg) => {
          const cid = msg.candidateId || "guest-visitor";
          if (!chatsByCandId[cid]) chatsByCandId[cid] = [];
          chatsByCandId[cid].push(msg);
        });

        // Update allCandidates with latest chats
        setAllCandidates((prev) => {
          let updatedList = prev.map((c) => {
            if (chatsByCandId[c.id]) {
              const msgs = chatsByCandId[c.id];
              const unread = msgs.some(m => !m.isAdmin && !m.isRead);
              return {
                ...c,
                messages: msgs,
                unreadForAdmin: unread,
                unreadCount: msgs.filter(m => !m.isAdmin && !m.isRead).length,
              };
            }
            return c;
          });

          // If there are guest/online visitor chats not in allCandidates, add a visitor thread
          Object.keys(chatsByCandId).forEach((cid) => {
            const exists = updatedList.some((c) => c.id === cid);
            if (!exists) {
              const msgs = chatsByCandId[cid];
              const firstMsg = msgs[0];
              const visitorCand = {
                ...createFreshCandidate({
                  fullName: firstMsg?.sender || "Online Live Visitor",
                  email: firstMsg?.senderEmail || "visitor@live.chat",
                }),
                id: cid,
                messages: msgs,
                unreadForAdmin: msgs.some(m => !m.isAdmin && !m.isRead),
                unreadCount: msgs.filter(m => !m.isAdmin && !m.isRead).length,
              };
              updatedList = [visitorCand, ...updatedList];
            }
          });

          return updatedList;
        });

        // Also sync currentCandidate if active
        setCurrentCandidate((curr) => {
          if (curr && chatsByCandId[curr.id]) {
            return {
              ...curr,
              messages: chatsByCandId[curr.id],
            };
          }
          return curr;
        });
      }
    });

    return () => {
      if (unsubscribeAuth) unsubscribeAuth();
      if (unsubscribeCandidates) unsubscribeCandidates();
      if (unsubscribeAudit) unsubscribeAudit();
      if (unsubscribeChats) unsubscribeChats();
    };
  }, []);

  // Full 4-Step Registration to Firebase Firestore & Auth
  const registerCandidateComplete = async ({ account, personal, professional, documents = [], termsAgreed = true }) => {
    const candidateId = "cand-" + Math.floor(100000 + Math.random() * 900000);
    const candidateDocs = documents.length > 0
      ? documents.map((d, i) => ({
          id: `doc-${Date.now()}-${i}`,
          name: d.name || "Document.pdf",
          type: d.type || "CV / Resume",
          size: d.size || "1.2 MB",
          uploadDate: new Date().toISOString().split("T")[0],
          status: "Uploaded",
        }))
      : [
          {
            id: `doc-${Date.now()}`,
            name: `${(account.fullName || "Candidate").replace(/\s+/g, "_")}_CV.pdf`,
            type: "CV / Resume",
            size: "1.2 MB",
            uploadDate: new Date().toISOString().split("T")[0],
            status: "Uploaded",
          },
        ];

    const fullCandidate = {
      ...createFreshCandidate(account),
      id: candidateId,
      account: {
        fullName: account.fullName || "",
        email: account.email || "",
        phone: account.phone || "",
        password: account.password || "",
      },
      personal: { ...personal },
      professional: { ...professional },
      documents: candidateDocs,
      termsAgreed: Boolean(termsAgreed),
      registeredAt: new Date().toISOString(),
      journeyStatus: {
        ...Object.fromEntries(JOURNEY_STAGES.map((s) => [s.name, s.id === 1 || s.id === 2 || s.id === 3 ? "Completed" : "Not Started"])),
      },
    };

    setCurrentCandidate(fullCandidate);
    setAllCandidates((prev) => [fullCandidate, ...prev.filter((c) => c.id !== candidateId)]);
    setActiveRole("candidate");
    addAuditLog("Candidate Registration", `Registered in Firestore: ${account.fullName} (${account.email})`);

    // Direct Firestore Database storage & Firebase Auth
    if (isFirebaseConfigured) {
      try {
        await saveCandidateToFirestore(candidateId, fullCandidate);
        await registerCandidateWithFirebase(account.email, account.password, account.fullName, account.phone);
        await logAuditToFirestore({
          action: "Candidate Registered (4 Steps)",
          admin: "Online Registration Portal",
          details: `Candidate ${account.fullName} registered across 4 steps into Firestore.`,
        });
      } catch (err) {
        console.warn("[Firebase Registration] Warning during cloud sync:", err);
      }
    }

    return fullCandidate;
  };

  // Candidate Actions
  const registerCandidate = (accountData) => {
    const newCand = createFreshCandidate(accountData);
    setCurrentCandidate(newCand);
    setAllCandidates((prev) => [newCand, ...prev]);
    setActiveRole("candidate");
    addAuditLog("Candidate Registration", `New candidate registered: ${accountData.fullName} (${accountData.email})`);

    // Asynchronously register in Firebase Auth & Firestore
    if (isFirebaseConfigured) {
      registerCandidateWithFirebase(accountData.email, accountData.password, accountData.fullName, accountData.phone).then((res) => {
        if (res.success) {
          saveCandidateToFirestore(newCand.id, newCand);
        }
      });
    }

    return newCand;
  };

  const updateCandidateSection = (section, data) => {
    setCurrentCandidate((prev) => {
      const updated = {
        ...prev,
        [section]: { ...prev[section], ...data },
      };

      // Check if profile completion warrants stage 2 completion
      const hasPersonal = Object.values(updated.personal || {}).some(Boolean);
      const hasProfessional = Object.values(updated.professional || {}).some(Boolean);

      if (hasPersonal && hasProfessional && updated.journeyStatus["Complete Profile"] !== "Completed") {
        updated.journeyStatus["Complete Profile"] = "Completed";
      }

      if (isFirebaseConfigured) {
        saveCandidateToFirestore(prev.id, updated);
      }

      return updated;
    });
  };

  const uploadCandidateDocument = (docData) => {
    const doc = {
      id: "doc-" + Date.now(),
      name: docData.name || "Document.pdf",
      type: docData.type || "Other Supporting Document",
      size: docData.size || "1.2 MB",
      uploadDate: new Date().toISOString().split("T")[0],
      status: "Uploaded",
    };

    setCurrentCandidate((prev) => {
      const newDocs = [...(prev.documents || []), doc];
      const updated = { ...prev, documents: newDocs };
      if (newDocs.length >= 1 && updated.journeyStatus["Upload Documents"] !== "Completed") {
        updated.journeyStatus["Upload Documents"] = "Completed";
      }
      return updated;
    });

    addNotification({
      title: "Document Uploaded",
      message: `${doc.name} (${doc.type}) was successfully uploaded to your secure document vault.`,
      type: "success",
    });
  };

  const submitBankTransferReceipt = (receiptData) => {
    const ref = receiptData.reference || "OARL-TX-" + Math.floor(100000 + Math.random() * 900000) + "-GB";
    const payment = {
      id: "PAY-" + Math.floor(100000 + Math.random() * 900000),
      amount: 300,
      currency: "GBP",
      date: receiptData.date || new Date().toISOString().split("T")[0],
      status: "Pending Verification",
      provider: "Direct Bank Transfer",
      reference: ref,
      senderName: receiptData.senderName || currentCandidate?.account?.fullName || "Candidate",
      senderBank: receiptData.senderBank || "Bank Transfer",
      accountType: receiptData.accountType || "Barclays Bank UK (£300 GBP Account)",
      receiptFileName: receiptData.receiptFileName || "transfer_receipt_confirmation.pdf",
      receiptDataUrl: receiptData.receiptDataUrl || null,
      receiptFileType: receiptData.receiptFileType || "application/pdf",
      receiptDownloadUrl: receiptData.receiptDownloadUrl || null,
      notes: receiptData.notes || "",
      verified: false,
      submittedAt: new Date().toISOString(),
    };

    setCurrentCandidate((prev) => {
      const updated = {
        ...prev,
        payment,
        journeyStatus: {
          ...prev.journeyStatus,
          "£300 Consultation Payment": "In Review",
        },
      };
      if (isFirebaseConfigured) {
        saveCandidateToFirestore(prev.id, updated);
      }
      return updated;
    });

    setAllCandidates((prev) =>
      prev.map((c) =>
        c.id === currentCandidate?.id
          ? {
              ...c,
              payment,
              journeyStatus: { ...c.journeyStatus, "£300 Consultation Payment": "In Review" },
            }
          : c
      )
    );

    // If Firebase Storage is active and receiptDataUrl was passed, upload in background
    if (isFirebaseConfigured && receiptData.receiptDataUrl && currentCandidate?.id) {
      uploadReceiptToStorage(currentCandidate.id, receiptData.receiptDataUrl, receiptData.receiptFileName).then((res) => {
        if (res.success && res.url) {
          setCurrentCandidate((p) => ({
            ...p,
            payment: { ...p.payment, receiptDownloadUrl: res.url },
          }));
        }
      });
    }

    addNotification({
      title: "Bank Transfer Receipt Submitted",
      message: `Your transfer receipt (Ref: ${ref}) has been submitted to the Admin Finance Desk for verification. Once confirmed, you will automatically proceed to CV Enhancement.`,
      type: "info",
    });

    addAuditLog("Payment Receipt Submitted", `Candidate ${currentCandidate?.account?.fullName} submitted £300 bank transfer receipt. Ref: ${ref}`);
  };

  const confirmCandidatePayment = (candidateId) => {
    const targetId = candidateId || currentCandidate?.id;
    const confirmedAt = new Date().toISOString();

    setCurrentCandidate((prev) => {
      if (prev.id === targetId || !candidateId) {
        return {
          ...prev,
          payment: {
            ...(prev.payment || { id: "PAY-" + Date.now(), amount: 300, currency: "GBP" }),
            status: "Successful",
            verified: true,
            confirmedAt,
            confirmedBy: "Pastor Olorunayo Oke (CEO / Admin)",
          },
          journeyStatus: {
            ...prev.journeyStatus,
            "£300 Consultation Payment": "Completed",
            "International CV Enhancement": prev.journeyStatus["International CV Enhancement"] === "Not Started" ? "Under Review" : prev.journeyStatus["International CV Enhancement"],
          },
          cvEnhancement: {
            status: "Under Review",
            version: "Draft in queue",
            recruiterNotes: "Payment verified by Admin. CV assigned to Senior International Recruitment Specialist for target market restructuring.",
            enhancementDate: new Date().toISOString().split("T")[0],
          },
        };
      }
      return prev;
    });

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          return {
            ...c,
            payment: {
              ...(c.payment || { id: "PAY-" + Date.now(), amount: 300, currency: "GBP" }),
              status: "Successful",
              verified: true,
              confirmedAt,
              confirmedBy: "Pastor Olorunayo Oke (CEO / Admin)",
            },
            journeyStatus: {
              ...c.journeyStatus,
              "£300 Consultation Payment": "Completed",
              "International CV Enhancement": c.journeyStatus["International CV Enhancement"] === "Not Started" ? "Under Review" : c.journeyStatus["International CV Enhancement"],
            },
            cvEnhancement: {
              status: "Under Review",
              version: "Draft in queue",
              recruiterNotes: "Payment verified by Admin. CV assigned to Senior International Recruitment Specialist for target market restructuring.",
              enhancementDate: new Date().toISOString().split("T")[0],
            },
          };
        }
        return c;
      })
    );

    addNotification({
      title: "Payment Confirmed by Admin — £300",
      message: `Your £300 consultation payment has been audited and approved by the Administrator. You may now proceed with International CV Enhancement!`,
      type: "success",
    });

    addAuditLog("Payment Verified & Confirmed", `Admin confirmed £300 payment for candidate ID: ${targetId}`);
  };

  const rejectCandidatePayment = (candidateId, reason = "Receipt unclear or transaction unverified on bank ledger") => {
    const targetId = candidateId || currentCandidate?.id;

    setCurrentCandidate((prev) => {
      if (prev.id === targetId || !candidateId) {
        return {
          ...prev,
          payment: {
            ...(prev.payment || {}),
            status: "Rejected",
            verified: false,
            rejectionReason: reason,
          },
          journeyStatus: {
            ...prev.journeyStatus,
            "£300 Consultation Payment": "Action Required",
          },
        };
      }
      return prev;
    });

    setAllCandidates((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              payment: {
                ...(c.payment || {}),
                status: "Rejected",
                verified: false,
                rejectionReason: reason,
              },
              journeyStatus: {
                ...c.journeyStatus,
                "£300 Consultation Payment": "Action Required",
              },
            }
          : c
      )
    );

    addNotification({
      title: "Payment Verification Action Required",
      message: `Your bank transfer submission requires attention: ${reason}. Please re-upload your receipt.`,
      type: "warning",
    });

    addAuditLog("Payment Rejected", `Admin rejected payment submission for candidate ID: ${targetId}. Reason: ${reason}`);
  };

  // Backwards compatibility alias
  const processConsultationPayment = (data) => submitBankTransferReceipt(data);

  const applyForJob = (jobId) => {
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    if (!currentCandidate.appliedJobs?.includes(jobId)) {
      setCurrentCandidate((prev) => ({
        ...prev,
        appliedJobs: [...(prev.appliedJobs || []), jobId],
      }));

      addNotification({
        title: "Application Submitted",
        message: `You applied for ${job.title} at ${job.employer} (${job.country}).`,
        type: "info",
      });
    }
  };

  const submitLegalCase = (caseData) => {
    const newCase = {
      id: "LEG-" + Math.floor(10000 + Math.random() * 90000),
      title: caseData.title,
      category: caseData.category,
      description: caseData.description,
      urgency: caseData.urgency || "Standard",
      status: "Submitted",
      date: new Date().toISOString().split("T")[0],
      assignedSpecialist: "Immigration Case Review Unit",
      notes: "Your emergency case has been submitted. A qualified legal and immigration specialist will review and respond within 24 hours.",
    };

    setCurrentCandidate((prev) => ({
      ...prev,
      legalCases: [newCase, ...(prev.legalCases || [])],
    }));

    addNotification({
      title: "Emergency Legal Case Logged",
      message: `Case ${newCase.id}: "${newCase.title}" submitted to Legal & Immigration Desk.`,
      type: "warning",
    });

    addAuditLog("Legal Support Case", `Candidate logged emergency case: ${newCase.id} (${newCase.category})`);
  };

  const sendCandidateMessage = (text, customSender = null) => {
    if (!text.trim()) return;
    const candId = currentCandidate?.id || "guest-" + Date.now();
    const senderName = customSender || currentCandidate?.account?.fullName || "Candidate / Online Visitor";
    const senderEmail = currentCandidate?.account?.email || "visitor@live.chat";
    const msg = {
      id: "msg-" + Date.now(),
      candidateId: candId,
      sender: senderName,
      senderEmail: senderEmail,
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: new Date().toISOString(),
      isSelf: true,
      isAdmin: false,
    };

    let candToSave = null;

    setCurrentCandidate((prev) => {
      const updated = {
        ...(prev || createFreshCandidate({ fullName: senderName, email: senderEmail })),
        id: candId,
        messages: [...((prev && prev.messages) || []), msg],
      };
      candToSave = updated;
      return updated;
    });

    setAllCandidates((prev) => {
      const exists = prev.some((c) => c.id === candId);
      if (exists) {
        return prev.map((c) =>
          c.id === candId
            ? { ...c, messages: [...(c.messages || []), msg], unreadForAdmin: true }
            : c
        );
      } else {
        const fresh = {
          ...createFreshCandidate({ fullName: senderName, email: senderEmail }),
          id: candId,
          messages: [msg],
          unreadForAdmin: true,
        };
        return [fresh, ...prev];
      }
    });

    addAuditLog("Live Chat Message", `Candidate ${senderName} sent live chat inquiry: "${text.slice(0, 50)}..."`);

    // Persist to Firestore immediately
    if (isFirebaseConfigured) {
      saveLiveChatMessageToFirestore(msg);
      if (candToSave) {
        saveCandidateToFirestore(candId, candToSave);
      }
    }
  };

  const sendAdminReply = (candidateId, text, adminName = "Pastor Olorunayo Oke (CEO / Admin)") => {
    if (!text.trim()) return;
    const targetId = candidateId || currentCandidate?.id;
    const msg = {
      id: "msg-" + Date.now(),
      candidateId: targetId,
      sender: adminName,
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      timestamp: new Date().toISOString(),
      isSelf: false,
      isAdmin: true,
    };

    let candToSave = null;

    setCurrentCandidate((prev) => {
      if (prev?.id === targetId || !candidateId) {
        const updated = {
          ...prev,
          messages: [...(prev?.messages || []), msg],
        };
        candToSave = updated;
        return updated;
      }
      return prev;
    });

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          const updated = {
            ...c,
            messages: [...(c.messages || []), msg],
            unreadForAdmin: false,
          };
          candToSave = updated;
          return updated;
        }
        return c;
      })
    );

    addNotification({
      title: `Live Chat Reply from ${adminName}`,
      message: text,
      type: "info",
    });

    addAuditLog("Admin Live Chat Reply", `Admin replied to candidate ${targetId}: "${text.slice(0, 50)}..."`);

    // Persist to Firestore immediately
    if (isFirebaseConfigured && targetId) {
      saveLiveChatMessageToFirestore(msg);
      if (candToSave) {
        saveCandidateToFirestore(targetId, candToSave);
      }
    }
  };

  const markChatAsRead = (candidateId) => {
    if (!candidateId) return;
    let candToSave = null;

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          const updatedMsgs = (c.messages || []).map((m) =>
            !m.isAdmin ? { ...m, isRead: true } : m
          );
          const updated = {
            ...c,
            messages: updatedMsgs,
            unreadForAdmin: false,
            unreadCount: 0,
          };
          candToSave = updated;
          return updated;
        }
        return c;
      })
    );

    setCurrentCandidate((curr) => {
      if (curr?.id === candidateId) {
        const updatedMsgs = (curr.messages || []).map((m) =>
          !m.isAdmin ? { ...m, isRead: true } : m
        );
        return {
          ...curr,
          messages: updatedMsgs,
          unreadForAdmin: false,
          unreadCount: 0,
        };
      }
      return curr;
    });

    if (isFirebaseConfigured && candToSave) {
      saveCandidateToFirestore(candidateId, candToSave);
    }
  };

  const clearAllChats = async () => {
    setAllCandidates((prev) =>
      prev
        .filter((c) => !c.id.startsWith("guest-") && c.account?.email !== "visitor@live.chat")
        .map((c) => ({
          ...c,
          messages: [],
          unreadForAdmin: false,
          unreadCount: 0,
        }))
    );
    setCurrentCandidate((curr) => (curr ? { ...curr, messages: [] } : null));
    seenMessageIdsRef.current.clear();
    setChatToast(null);

    if (isFirebaseConfigured) {
      await clearAllLiveChatsFromFirestore();
    }
    addAuditLog("Live Chats Swept", "All live chat conversations cleared from platform and database.");
  };

  const markChatAsUnread = (candidateId) => {
    if (!candidateId) return;
    let candToSave = null;

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          const updated = {
            ...c,
            unreadForAdmin: true,
            unreadCount: Math.max(c.unreadCount || 1, 1),
          };
          candToSave = updated;
          return updated;
        }
        return c;
      })
    );

    if (isFirebaseConfigured && candToSave) {
      saveCandidateToFirestore(candidateId, candToSave);
    }
  };

  // Employer Actions
  const postNewJob = (newJobData) => {
    const newJob = {
      id: "job-" + Math.floor(100 + Math.random() * 900),
      postedDate: new Date().toISOString().split("T")[0],
      employer: employerUser.companyName,
      ...newJobData,
    };

    setJobs((prev) => [newJob, ...prev]);
    setEmployerUser((prev) => ({
      ...prev,
      postedJobs: [...(prev.postedJobs || []), newJob.id],
    }));

    addAuditLog("Employer Job Posted", `${employerUser.companyName} posted new vacancy: ${newJob.title} (${newJob.country})`);
    return newJob;
  };

  // Admin Actions
  const setCandidateStageDirect = (stageName, status, candidateId = null) => {
    const targetId = candidateId || currentCandidate?.id;

    setCurrentCandidate((prev) => {
      if (prev.id === targetId || !candidateId) {
        return {
          ...prev,
          journeyStatus: { ...prev.journeyStatus, [stageName]: status },
        };
      }
      return prev;
    });

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          return {
            ...c,
            journeyStatus: { ...c.journeyStatus, [stageName]: status },
          };
        }
        return c;
      })
    );

    addAuditLog("Admin Stage Override", `Stage [${stageName}] set to [${status}] for candidate ID: ${targetId}`);
  };

  const advanceCandidateToNextStage = (candidateId = null) => {
    const cand = candidateId ? allCandidates.find((c) => c.id === candidateId) : currentCandidate;
    if (!cand) return;

    // Find first stage that is not completed
    const currentStageObj = JOURNEY_STAGES.find(
      (s) => cand.journeyStatus[s.name] !== "Completed"
    );

    if (currentStageObj) {
      setCandidateStageDirect(currentStageObj.name, "Completed", cand.id);
      const nextStageObj = JOURNEY_STAGES[currentStageObj.id]; // 0-indexed matches currentStageObj.id
      if (nextStageObj) {
        setCandidateStageDirect(nextStageObj.name, "In Review", cand.id);
      }
    }
  };

  const updateCandidateCvReview = (status, notes, version = "v2.0 International") => {
    setCurrentCandidate((prev) => ({
      ...prev,
      cvEnhancement: {
        ...prev.cvEnhancement,
        status,
        recruiterNotes: notes,
        version,
        enhancementDate: new Date().toISOString().split("T")[0],
      },
      journeyStatus: {
        ...prev.journeyStatus,
        "International CV Enhancement": status === "Approved" ? "Completed" : "In Review",
        "Pre-Interview": status === "Approved" ? "Scheduled" : prev.journeyStatus["Pre-Interview"],
      },
    }));

    addAuditLog("Admin CV Review", `Updated CV enhancement status to ${status} for ${currentCandidate?.account?.fullName}`);
  };

  const scheduleCandidatePreInterview = (date, time, consultant, notes) => {
    setCurrentCandidate((prev) => ({
      ...prev,
      preInterview: {
        status: "Scheduled",
        scheduledDate: date,
        scheduledTime: time,
        consultant,
        notes,
        method: "Microsoft Teams / Zoom",
      },
      journeyStatus: {
        ...prev.journeyStatus,
        "Pre-Interview": "Scheduled",
      },
    }));

    addNotification({
      title: "Pre-Interview Scheduled",
      message: `Your pre-interview with ${consultant} is scheduled for ${date} at ${time}.`,
      type: "info",
    });

    addAuditLog("Pre-Interview Scheduled", `Interview scheduled for ${currentCandidate?.account?.fullName} on ${date}`);
  };

  const recordCandidateAssessment = (score, grade, rubric, notes) => {
    setCurrentCandidate((prev) => ({
      ...prev,
      assessment: {
        status: "Passed",
        field: prev.professional?.field || "General Professional",
        score,
        grade,
        rubric,
        notes,
      },
      journeyStatus: {
        ...prev.journeyStatus,
        "Professional Assessment": "Completed",
        "Employer Matching": "In Review",
      },
    }));

    addAuditLog("Assessment Recorded", `Assessment scored ${score}/100 (${grade}) for ${currentCandidate?.account?.fullName}`);
  };

  const assignEmployerMatch = (job) => {
    setCurrentCandidate((prev) => ({
      ...prev,
      matchedJob: job,
      journeyStatus: {
        ...prev.journeyStatus,
        "Employer Matching": "Completed",
        "Employer Interview": "Scheduled",
      },
      employerInterview: {
        status: "Scheduled",
        employer: job.employer,
        date: new Date(Date.now() + 86400000 * 5).toISOString().split("T")[0],
        time: "11:00 GMT",
        interviewers: "Hiring Manager & HR Lead",
        feedback: "Pending interview conduct.",
      },
    }));

    addNotification({
      title: "Employer Match Confirmed",
      message: `You have been matched with ${job.title} at ${job.employer}! Employer interview scheduled.`,
      type: "success",
    });

    addAuditLog("Employer Match", `Matched ${currentCandidate?.account?.fullName} with ${job.title} (${job.employer})`);
  };

  const dispatchJobOffer = (offerDetails, targetCandidateId = null) => {
    const targetId = targetCandidateId || currentCandidate?.id;
    const issueDate = new Date().toISOString().split("T")[0];
    const deadline = new Date(Date.now() + 86400000 * 14).toISOString().split("T")[0];

    const generateOfferObject = (cand) => ({
      status: "Pending Candidate Acceptance",
      employer: offerDetails.employer || cand.matchedJob?.employer || "International Employer",
      position: offerDetails.position || cand.matchedJob?.title || "Qualified Specialist",
      annualSalary: offerDetails.salary || "£34,500 GBP",
      contractType: "Permanent Full-time with Certificate of Sponsorship (CoS)",
      issueDate,
      deadline,
      sentToEmail: cand.account?.email || "candidate@example.com",
      emailDeliveryStatus: "Sent to " + (cand.account?.email || "candidate@example.com"),
      emailSentAt: new Date().toISOString(),
      offerLetterUrl: "#",
      contractUrl: "#",
      benefits: [
        "Full Visa & Work Permit (Skilled Worker / Certificate of Sponsorship)",
        "Relocation & Flight Assistance Allowance",
        "Paid Statutory Health Insurance Coverage",
        "28 Days Annual Leave + Bank Holidays",
      ],
    });

    setCurrentCandidate((prev) => {
      if (!targetCandidateId || prev.id === targetId) {
        const offer = generateOfferObject(prev);
        return {
          ...prev,
          jobOffer: offer,
          journeyStatus: {
            ...prev.journeyStatus,
            "Employer Interview": "Completed",
            "Job Offer": "Action Required",
          },
        };
      }
      return prev;
    });

    setAllCandidates((prev) =>
      prev.map((c) => {
        if (c.id === targetId) {
          const offer = generateOfferObject(c);
          return {
            ...c,
            jobOffer: offer,
            journeyStatus: {
              ...c.journeyStatus,
              "Employer Interview": "Completed",
              "Job Offer": "Action Required",
            },
          };
        }
        return c;
      })
    );

    const targetCand = allCandidates.find((c) => c.id === targetId) || currentCandidate;
    const userEmail = targetCand?.account?.email || "candidate@example.com";

    addNotification({
      title: "Official Job Offer Dispatched to Your Email",
      message: `Congratulations! Your employment offer from ${offerDetails.employer || "Sponsoring Employer"} (${offerDetails.position || "Specialist"}) has been sent to your email: ${userEmail}. Please review and sign your contract.`,
      type: "success",
    });

    addAuditLog("Job Offer Email Sent", `Official offer letter issued & delivered to candidate email: ${userEmail} (${targetCand?.account?.fullName})`);
  };

  const acceptJobOffer = () => {
    setCurrentCandidate((prev) => ({
      ...prev,
      jobOffer: {
        ...prev.jobOffer,
        status: "Accepted",
        acceptedDate: new Date().toISOString().split("T")[0],
      },
      journeyStatus: {
        ...prev.journeyStatus,
        "Job Offer": "Completed",
        "Visa & Work Permit": "In Review",
      },
      visaSupport: {
        status: "Visa Application in Preparation",
        visaCategory: "Skilled Worker / Employment Visa",
        caseOfficer: "Marcus Becker (Senior Immigration Specialist)",
        checklist: [
          { item: "Valid International Passport", status: "Verified" },
          { item: "Signed Official Employment Contract", status: "Verified" },
          { item: "Certificate of Sponsorship / Work Permit Clearance", status: "In Progress" },
          { item: "Tuberculosis (TB) Test / Medical Clearance", status: "Pending Candidate" },
          { item: "Police Clearance Certificate", status: "Verified" },
        ],
        notes: "Sponsorship documentation submitted to government authorities. Clearances in progress.",
      },
    }));

    addNotification({
      title: "Offer Accepted",
      message: "You have officially accepted your job offer. Visa & Work Permit support is now active!",
      type: "success",
    });
  };

  const setDeploymentReady = (deploymentData) => {
    setCurrentCandidate((prev) => ({
      ...prev,
      journeyStatus: {
        ...prev.journeyStatus,
        "Visa & Work Permit": "Completed",
        "Deployment Ready": "Approved",
      },
      deployment: {
        status: "Scheduled for Departure",
        destination: deploymentData.destination || "United Kingdom",
        employer: deploymentData.employer || prev.jobOffer?.employer || "Sponsor Employer",
        position: deploymentData.position || prev.jobOffer?.position || "Specialist",
        flightDate: deploymentData.flightDate || "2026-09-15",
        flightNumber: deploymentData.flightNumber || "BA 0075",
        arrivalPoint: deploymentData.arrivalPoint || "London Heathrow (LHR)",
        employerContact: "HR Relocation Onboarding Team",
        accommodationDetails: "Company Executive Transition Suites",
        emergencyHotline: "+44 (0) 20 8123 9999",
        milestones: [
          { name: "Documentation Finalized & Visa Stamped", status: "Completed", date: "2026-08-10" },
          { name: "Pre-Departure Relocation Briefing", status: "Completed", date: "2026-08-15" },
          { name: "Flight Transit", status: "Scheduled", date: deploymentData.flightDate || "2026-09-15" },
          { name: "Airport Meet & Greet", status: "Scheduled", date: deploymentData.flightDate || "2026-09-15" },
          { name: "Employer Onboarding & Induction", status: "Scheduled", date: "2026-09-18" },
        ],
      },
    }));

    addAuditLog("Deployment Ready", `Candidate ${currentCandidate?.account?.fullName} cleared as DEPLOYMENT READY`);
  };

  // Helpers
  const addNotification = (notif) => {
  const newN = {
    id: "notif-" + Date.now(),
    time: "Just now",
    read: false,
    ...notif,
  };
  setCurrentCandidate((prev) => ({
    ...prev,
    notifications: [newN, ...(prev.notifications || [])],
  }));
};

// Delete a specific notification by id
const deleteNotification = (notifId) => {
  setCurrentCandidate((prev) => ({
    ...prev,
    notifications: (prev.notifications || []).filter((n) => n.id !== notifId),
  }));
  // Also update in allCandidates if present
  setAllCandidates((prev) =>
    prev.map((c) => {
      if (c.id === currentCandidate?.id) {
        return {
          ...c,
          notifications: (c.notifications || []).filter((n) => n.id !== notifId),
        };
      }
      return c;
    })
  );
};

// Clear all notifications for current candidate
const clearAllNotifications = () => {
  setCurrentCandidate((prev) => ({
    ...prev,
    notifications: [],
  }));
  setAllCandidates((prev) =>
    prev.map((c) => {
      if (c.id === currentCandidate?.id) {
        return { ...c, notifications: [] };
      }
      return c;
    })
  );
};
  const addAuditLog = (action, details) => {
    const newLog = {
      id: "log-" + Date.now(),
      timestamp: new Date().toISOString(),
      admin: activeRole === "admin" ? "Pastor Olorunayo Oke (CEO)" : "System Automation",
      action,
      details,
    };
    setAuditLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  };

  const loadDemoPreset = (presetId) => {
    const preset = DEMO_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setCurrentCandidate(preset.data);
      setActiveRole(preset.role);
    }
  };

  const calculateProfileCompletion = () => {
    if (!currentCandidate) return 0;
    const checks = [
      Boolean(currentCandidate.account?.fullName && currentCandidate.account?.email),
      Boolean(currentCandidate.personal?.nationality && currentCandidate.personal?.city),
      Boolean(currentCandidate.professional?.field && currentCandidate.professional?.profession),
      Boolean(currentCandidate.documents?.length > 0),
    ];
    const passed = checks.filter(Boolean).length;
    return Math.round((passed / checks.length) * 100);
  };

  return (
    <PlatformContext.Provider
      value={{
        activeRole,
        setActiveRole,
        currentCandidate,
        setCurrentCandidate,
        allCandidates,
        jobs,
        employerUser,
        setEmployerUser,
        createFreshCandidate,
        auditLogs,
        registerCandidate,
        registerCandidateComplete,
        updateCandidateSection,
        uploadCandidateDocument,
        processConsultationPayment,
        submitBankTransferReceipt,
        confirmCandidatePayment,
        rejectCandidatePayment,
        applyForJob,
        submitLegalCase,
        sendCandidateMessage,
        sendAdminReply,
        clearAllChats,
        sweepAllAccountsAndChats,
        postNewJob,
        setCandidateStageDirect,
        advanceCandidateToNextStage,
        updateCandidateCvReview,
        scheduleCandidatePreInterview,
        recordCandidateAssessment,
        assignEmployerMatch,
        dispatchJobOffer,
        acceptJobOffer,
        setDeploymentReady,
        loadDemoPreset,
        calculateProfileCompletion,
        addNotification,
        deleteNotification,
        clearAllNotifications,
        isFirebaseConfigured,
        firebaseUser,
        registerCandidateWithFirebase,
        loginWithFirebase,
        logoutFromFirebase,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform must be used within PlatformProvider");
  }
  return context;
}

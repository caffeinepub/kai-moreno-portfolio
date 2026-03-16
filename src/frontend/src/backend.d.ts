import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ArtworkFeedback {
    name: string;
    comment: string;
    timestamp: Time;
}
export interface ContactMessage {
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    getAllMessages(): Promise<Array<ContactMessage>>;
    getArtworkFeedback(): Promise<Array<ArtworkFeedback>>;
    submitArtworkFeedback(name: string, comment: string): Promise<void>;
    submitContactMessage(name: string, email: string, subject: string, message: string): Promise<void>;
}

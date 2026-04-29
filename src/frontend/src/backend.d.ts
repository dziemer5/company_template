import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInput {
    name: string;
    email: string;
    message: string;
}
export type SubmitResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export type Timestamp = bigint;
export interface ReviewInput {
    starRating: bigint;
    clientName: string;
    quote: string;
    titleOrCompany: string;
}
export interface Review {
    id: bigint;
    starRating: bigint;
    clientName: string;
    createdAt: Timestamp;
    quote: string;
    titleOrCompany: string;
}
export interface backendInterface {
    addReview(input: ReviewInput): Promise<SubmitResult>;
    listReviews(): Promise<Array<Review>>;
    submitContact(input: ContactInput): Promise<SubmitResult>;
}

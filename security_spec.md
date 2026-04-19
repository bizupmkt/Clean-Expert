# Security Specification - Clean Expert

## Data Invariants
1. A booking must have a non-empty `userName`, `phoneNumber`, `date`, and `timeSlot`.
2. A new booking MUST always start with the status 'pending'.
3. Only users with the 'admin' role (stored in /users/{uid}) can change the status of a booking to 'completed' or 'cancelled'.
4. Users cannot change their own `role` field.
5. `updatedAt` and `createdAt` timestamps must be validated against `request.time`.

## The Dirty Dozen (Attack Vectors)
1. **Identity Theft**: User A tries to create a booking with `userId` of User B.
2. **Privilege Escalation**: User A tries to update their own `users/{uid}` document to set `role: "admin"`.
3. **Ghost Update**: User A tries to update a booking as another user.
4. **State Skip**: User A tries to create a booking with `status: "completed"`.
5. **ID Poisoning**: Malicious user injects a 2MB string as a Document ID.
6. **Relational Sync Break**: User tries to update a booking but removes the required `phoneNumber`.
7. **Timestamp Spoofing**: User tries to set `createdAt` to a point in the future/past.
8. **Shadow Field Injection**: User tries to add `isVIP: true` to a booking document.
9. **Admin Impersonarion**: Non-admin tries to cancel someone else's booking.
10. **PII Leakage**: Authenticated user tries to list all user profiles.
11. **Orphaned Record**: User tries to create a booking without being logged in.
12. **Terminal State Bypass**: User tries to change a 'completed' booking back to 'pending'.

## Rule Requirements
- `match /users/{uid}`: read allowed if `request.auth.uid == uid` or `isAdmin()`. write allowed for `uid` only for non-role fields.
- `match /bookings/{id}`: create allowed if `isSignedIn()` and `request.resource.data.userId == request.auth.uid`. list allowed if `resource.data.userId == request.auth.uid` or `isAdmin()`. update allowed if `isAdmin()` or (isOwner AND restricted fields).

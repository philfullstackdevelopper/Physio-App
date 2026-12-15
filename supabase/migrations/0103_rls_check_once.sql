-- =============================================================================
-- 0103 — Règles d'accès plus rapides : « qui est connecté ? » calculé une fois
-- (2026-12-15, accord de Philippe le 15/12 : « make the changes if it can help
-- us go quicker and doesn't affect anything else »)
--
-- EN CLAIR : chaque règle d'accès (RLS) demande « qui est la personne
-- connectée ? » (current_app_user_id()), « ce kiné est-il suspendu ? »
-- (current_user_is_blocked_instructor()) ou « quel est son cabinet ? »
-- (my_cabinet_id()). Postgres reposait la question POUR CHAQUE LIGNE lue :
-- des centaines de fois pour une liste de séances. Écrite
-- « ( SELECT current_app_user_id() ) », la même question est posée UNE fois
-- par requête et la réponse réutilisée (méthode recommandée par Supabase et
-- PostgreSQL pour les règles d'accès).
--
-- RÈGLES D'ACCÈS (RLS) : AUCUNE règle ajoutée, retirée, élargie ou
-- restreinte. Les 74 règles modifiées gardent exactement le même texte, à
-- l'enveloppe « ( SELECT … ) » près ; les autres ne bougent pas.
-- Vérifié avant application, dans une transaction annulée : 22 comptes
-- (21 comptes + visiteur non connecté) × 30 tables = 660 comparaisons, mêmes
-- lignes visibles avant et après (0 différence, 37 058 lignes au total).
-- Lecture des contenus de séances : 64 ms → 11 ms.
--
-- Rejouable sans risque. Pas de begin/commit (scripts/migrate.mjs ouvre déjà la
-- transaction). Généré par la vérification elle-même (texte des règles en base,
-- pg_policies), pour ne rien recopier à la main.
-- =============================================================================

alter policy "account_deletion_requests_select_own" on public."account_deletion_requests"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "body_parts_select_all" on public."body_parts"
  using ((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL));

alter policy "cabinet_members_select" on public."cabinet_members"
  using (((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (cabinet_id = ( SELECT my_cabinet_id() AS my_cabinet_id))));

alter policy "cabinet_memberships_read" on public."cabinet_memberships"
  using (((member_instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (payer_instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))));

alter policy "cabinets_select" on public."cabinets"
  using (((id = ( SELECT my_cabinet_id() AS my_cabinet_id)) OR (EXISTS ( SELECT 1
   FROM cabinet_members m
  WHERE ((m.cabinet_id = cabinets.id) AND (m.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))))));

alter policy "conditions_delete_own" on public."conditions"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "conditions_insert_instructor" on public."conditions"
  with check (((created_by = ( SELECT current_app_user_id() AS current_app_user_id)) AND (EXISTS ( SELECT 1
   FROM instructors i
  WHERE (i.id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "conditions_select_all" on public."conditions"
  using ((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL));

alter policy "conditions_update_own" on public."conditions"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "ex_body_parts_insert_owner" on public."exercise_body_parts"
  with check ((EXISTS ( SELECT 1
   FROM exercises e
  WHERE ((e.id = exercise_body_parts.exercise_id) AND (e.created_by = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "ex_body_parts_select_all" on public."exercise_body_parts"
  using ((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL));

alter policy "exercise_results_instructor_read" on public."exercise_results"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = exercise_results.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "exercise_results_not_blocked_instructor" on public."exercise_results"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "exercise_results_patient_delete" on public."exercise_results"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "exercise_results_patient_insert" on public."exercise_results"
  with check (((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (EXISTS ( SELECT 1
   FROM workout_logs l
  WHERE ((l.id = exercise_results.workout_log_id) AND (l.patient_id = ( SELECT current_app_user_id() AS current_app_user_id)))))));

alter policy "exercise_results_patient_select" on public."exercise_results"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "exercises_delete_own" on public."exercises"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "exercises_insert_instructor" on public."exercises"
  with check (((created_by = ( SELECT current_app_user_id() AS current_app_user_id)) AND (EXISTS ( SELECT 1
   FROM instructors i
  WHERE (i.id = ( SELECT current_app_user_id() AS current_app_user_id)))) AND (publication_status = ANY (ARRAY['private'::text, 'pending'::text])) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = exercises.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))));

alter policy "exercises_not_blocked_instructor" on public."exercises"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "exercises_select_visible" on public."exercises"
  using (((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL) AND ((created_by IS NULL) OR (publication_status = 'published'::text) OR (created_by = ( SELECT current_app_user_id() AS current_app_user_id)) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (p.instructor_id = exercises.created_by) AND ((exercises.patient_id IS NULL) OR (exercises.patient_id = p.id))))) OR ((visibility = 'cabinet'::text) AND (patient_id IS NULL) AND (cabinet_of(created_by) IS NOT NULL) AND (cabinet_of(created_by) = ( SELECT my_cabinet_id() AS my_cabinet_id))) OR (EXISTS ( SELECT 1
   FROM (patient_recommended_workouts r
     JOIN workout_exercises we ON ((we.workout_id = r.workout_id)))
  WHERE ((r.patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (we.exercise_id = exercises.id)))) OR (EXISTS ( SELECT 1
   FROM (workouts w
     JOIN workout_exercises we ON ((we.workout_id = w.id)))
  WHERE ((w.patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (we.exercise_id = exercises.id)))))));

alter policy "exercises_update_own" on public."exercises"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check (((created_by = ( SELECT current_app_user_id() AS current_app_user_id)) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = exercises.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))));

alter policy "instructor_blocks_select_own" on public."instructor_blocks"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "connect_accounts_patient_read" on public."instructor_connect_accounts"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.instructor_id = instructor_connect_accounts.instructor_id) AND (p.id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "connect_accounts_self_read" on public."instructor_connect_accounts"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "instructor_fee_waivers_select_own" on public."instructor_fee_waivers"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "hidden_wk_instructor_all" on public."instructor_hidden_workouts"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "platform_billing_self_read" on public."instructor_platform_billing"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "instructors_insert_self" on public."instructors"
  with check (((id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (status = 'pending'::text) AND (NOT (EXISTS ( SELECT 1
   FROM patients p
  WHERE (p.id = ( SELECT current_app_user_id() AS current_app_user_id)))))));

alter policy "instructors_select_own" on public."instructors"
  using ((id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "instructors_select_own_patient" on public."instructors"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.instructor_id = instructors.id) AND (p.id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "instructors_update_own" on public."instructors"
  using ((id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "monthly_reviews_instructor_read" on public."monthly_reviews"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "monthly_reviews_not_blocked_instructor" on public."monthly_reviews"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "monthly_reviews_patient_read" on public."monthly_reviews"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "feedback_instructor_read" on public."patient_feedback"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = patient_feedback.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "feedback_self" on public."patient_feedback"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_feedback_not_blocked_instructor" on public."patient_feedback"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "follow_ups_instructor_read" on public."patient_follow_ups"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "follow_ups_patient_read" on public."patient_follow_ups"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_follow_ups_not_blocked_instructor" on public."patient_follow_ups"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "patient_messages_instructor_mark_read" on public."patient_messages"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_messages_instructor_read" on public."patient_messages"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_messages_instructor_write" on public."patient_messages"
  with check (((sender = 'instructor'::text) AND (instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = patient_messages.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))))));

alter policy "patient_messages_not_blocked_instructor" on public."patient_messages"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "patient_messages_patient_mark_read" on public."patient_messages"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_messages_patient_read" on public."patient_messages"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_messages_patient_write" on public."patient_messages"
  with check (((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) AND (sender = 'patient'::text) AND (instructor_id = ( SELECT patients.instructor_id
   FROM patients
  WHERE (patients.id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "patient_profiles_by_instructor" on public."patient_profiles"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = patient_profiles.id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "patient_profiles_not_blocked_instructor" on public."patient_profiles"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "patient_profiles_self" on public."patient_profiles"
  using ((id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patient_recommended_workouts_not_blocked_instructor" on public."patient_recommended_workouts"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "recwk_instructor_all" on public."patient_recommended_workouts"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = patient_recommended_workouts.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))
  with check ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = patient_recommended_workouts.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "recwk_patient_read" on public."patient_recommended_workouts"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patients_insert_by_instructor" on public."patients"
  with check ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "patients_not_blocked_instructor" on public."patients"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "patients_select" on public."patients"
  using (((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (id = ( SELECT current_app_user_id() AS current_app_user_id))));

alter policy "patients_update_by_instructor" on public."patients"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "platform_invoices_self_read" on public."platform_invoices"
  using ((instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "push_tokens_select_own" on public."push_tokens"
  using ((app_user_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "subscriptions_instructor_read" on public."subscriptions"
  using ((EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = subscriptions.user_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "subscriptions_not_blocked_instructor" on public."subscriptions"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "subscriptions_self_read" on public."subscriptions"
  using ((user_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "workout_ex_select_visible" on public."workout_exercises"
  using (((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL) AND (EXISTS ( SELECT 1
   FROM workouts w
  WHERE ((w.id = workout_exercises.workout_id) AND ((w.patient_id IS NULL) OR (w.patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (EXISTS ( SELECT 1
           FROM patients p
          WHERE ((p.id = w.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))))))))));

alter policy "workout_ex_write_owner" on public."workout_exercises"
  using ((EXISTS ( SELECT 1
   FROM workouts w
  WHERE ((w.id = workout_exercises.workout_id) AND (w.created_by = ( SELECT current_app_user_id() AS current_app_user_id))))))
  with check ((EXISTS ( SELECT 1
   FROM workouts w
  WHERE ((w.id = workout_exercises.workout_id) AND (w.created_by = ( SELECT current_app_user_id() AS current_app_user_id))))));

alter policy "workout_exercises_not_blocked_instructor" on public."workout_exercises"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "workout_logs_delete_patient" on public."workout_logs"
  using ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "workout_logs_insert_patient" on public."workout_logs"
  with check ((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "workout_logs_not_blocked_instructor" on public."workout_logs"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "workout_logs_select" on public."workout_logs"
  using (((patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = workout_logs.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id)))))));

alter policy "workouts_delete_owner" on public."workouts"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)));

alter policy "workouts_insert_owner" on public."workouts"
  with check (((created_by = ( SELECT current_app_user_id() AS current_app_user_id)) AND (EXISTS ( SELECT 1
   FROM instructors i
  WHERE (i.id = ( SELECT current_app_user_id() AS current_app_user_id)))) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = workouts.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))));

alter policy "workouts_not_blocked_instructor" on public."workouts"
  using ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)))
  with check ((NOT ( SELECT current_user_is_blocked_instructor() AS current_user_is_blocked_instructor)));

alter policy "workouts_select_visible" on public."workouts"
  using (((( SELECT current_app_user_id() AS current_app_user_id) IS NOT NULL) AND ((patient_id IS NULL) OR (patient_id = ( SELECT current_app_user_id() AS current_app_user_id)) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = workouts.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))));

alter policy "workouts_update_owner" on public."workouts"
  using ((created_by = ( SELECT current_app_user_id() AS current_app_user_id)))
  with check (((created_by = ( SELECT current_app_user_id() AS current_app_user_id)) AND ((patient_id IS NULL) OR (EXISTS ( SELECT 1
   FROM patients p
  WHERE ((p.id = workouts.patient_id) AND (p.instructor_id = ( SELECT current_app_user_id() AS current_app_user_id))))))));

import { useMemo } from 'react';
import {
  mapFormDtoToProfilePayload,
  mapProfileToFormDto,
  useAdminMutations,
  useProfile,
} from '../../core/index.js';
import { useDirection } from './useDirection.js';
import ProfileEditorView from '../components/dashboard/ProfileEditorView.jsx';

export function ProfileEditorPresenter() {
  const { t } = useDirection();
  const { data: profile } = useProfile();
  const { updateProfile } = useAdminMutations();

  const formDefaults = useMemo(() => mapProfileToFormDto(profile), [profile]);

  const handleSubmitProfile = (values) => {
    updateProfile.mutate(mapFormDtoToProfilePayload(values));
  };

  return (
    <ProfileEditorView
      formDefaults={formDefaults}
      isSaving={updateProfile.isPending}
      onSubmitProfile={handleSubmitProfile}
      labels={t.admin.profile}
    />
  );
}

export default ProfileEditorPresenter;

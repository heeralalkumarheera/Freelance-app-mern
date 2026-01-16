// Form validation utilities
export const validateProfileForm = (formData, role) => {
  const errors = {};

  if (role === 'freelancer') {
    if (!formData.headline?.trim()) {
      errors.headline = 'Professional headline is required';
    }
    if (!formData.bio?.trim()) {
      errors.bio = 'Bio is required';
    }
    if (!formData.hourlyRate || formData.hourlyRate <= 0) {
      errors.hourlyRate = 'Valid hourly rate is required';
    }
    if (!formData.skills || formData.skills.length === 0) {
      errors.skills = 'At least one skill is required';
    }
  } else if (role === 'client') {
    if (!formData.companyName?.trim()) {
      errors.companyName = 'Company name is required';
    }
    if (!formData.industry?.trim()) {
      errors.industry = 'Industry is required';
    }
    if (!formData.companySize?.trim()) {
      errors.companySize = 'Company size is required';
    }
  }

  return errors;
};

export const validateProjectForm = (formData) => {
  const errors = {};

  if (!formData.title?.trim()) {
    errors.title = 'Project title is required';
  }
  if (!formData.description?.trim()) {
    errors.description = 'Project description is required';
  }
  if (!formData.budget || formData.budget <= 0) {
    errors.budget = 'Valid budget is required';
  }
  if (!formData.category?.trim()) {
    errors.category = 'Category is required';
  }
  if (!formData.requiredSkills || formData.requiredSkills.length === 0) {
    errors.requiredSkills = 'At least one required skill is required';
  }

  return errors;
};

export const validateApplicationForm = (formData) => {
  const errors = {};

  if (!formData.bidAmount || formData.bidAmount <= 0) {
    errors.bidAmount = 'Valid bid amount is required';
  }
  if (!formData.coverLetter?.trim()) {
    errors.coverLetter = 'Cover letter is required';
  }

  return errors;
};

export const validateMessageForm = (formData) => {
  const errors = {};

  if (!formData.trim()) {
    errors.message = 'Message cannot be empty';
  }

  return errors;
};

export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};

export const getFirstError = (errors) => {
  const keys = Object.keys(errors);
  return keys.length > 0 ? errors[keys[0]] : null;
};

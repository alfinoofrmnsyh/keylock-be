import type { Schema, Struct } from '@strapi/strapi';

export interface AdvantagesAdvantages extends Struct.ComponentSchema {
  collectionName: 'components_advantages_advantages';
  info: {
    displayName: 'advantages';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon_name: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface BulletPointsBulletPoints extends Struct.ComponentSchema {
  collectionName: 'components_bullet_points_bullet_points';
  info: {
    displayName: 'bullet_points';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface CategoriesCategories extends Struct.ComponentSchema {
  collectionName: 'components_categories_categories';
  info: {
    displayName: 'categories';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    slug: Schema.Attribute.String;
  };
}

export interface CitiesCities extends Struct.ComponentSchema {
  collectionName: 'components_cities_cities';
  info: {
    displayName: 'cities';
  };
  attributes: {
    lat: Schema.Attribute.String;
    lng: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface ElementsProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_elements_process_steps';
  info: {
    displayName: 'Process Step';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface FaqsFaqs extends Struct.ComponentSchema {
  collectionName: 'components_faqs_faqs';
  info: {
    displayName: 'faqs';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.Text;
  };
}

export interface FeaturesFeatures extends Struct.ComponentSchema {
  collectionName: 'components_features_features';
  info: {
    displayName: 'features';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface LinksLinks extends Struct.ComponentSchema {
  collectionName: 'components_links_links';
  info: {
    displayName: 'Links';
  };
  attributes: {
    homepages: Schema.Attribute.Relation<'oneToMany', 'api::homepage.homepage'>;
  };
}

export interface MissionListMissionList extends Struct.ComponentSchema {
  collectionName: 'components_mission_list_mission_lists';
  info: {
    displayName: 'mission_list';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SectionsAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_sections';
  info: {
    displayName: 'About Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    bullet_points: Schema.Attribute.Component<
      'bullet-points.bullet-points',
      true
    >;
    description: Schema.Attribute.Text;
    stats: Schema.Attribute.Component<'stats.stats', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsAdvantagesSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_advantages_sections';
  info: {
    displayName: 'Advantages Section';
  };
  attributes: {
    advantages: Schema.Attribute.Component<'advantages.advantages', true>;
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCoverageSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_coverage_sections';
  info: {
    displayName: 'Coverage Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    cities: Schema.Attribute.Component<'cities.cities', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCtaSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_cta_sections';
  info: {
    displayName: 'Cta Section';
  };
  attributes: {
    btn_link1: Schema.Attribute.Text;
    btn_link2: Schema.Attribute.String;
    btn_text1: Schema.Attribute.String;
    btn_text2: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_faq_sections';
  info: {
    displayName: 'Faq Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    faqs: Schema.Attribute.Component<'faqs.faqs', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsFooterSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_footer_sections';
  info: {
    displayName: 'Footer Section';
  };
  attributes: {
    address: Schema.Attribute.Text;
    copyright_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    email: Schema.Attribute.String;
    google_maps_url: Schema.Attribute.Text;
    keywords_text: Schema.Attribute.Text;
    phone: Schema.Attribute.String;
    whatsapp_label: Schema.Attribute.String;
    whatsapp_number: Schema.Attribute.String;
  };
}

export interface SectionsHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    cta_text: Schema.Attribute.String;
    cta_text2: Schema.Attribute.String;
    hero_badge: Schema.Attribute.String;
    hero_cta_link: Schema.Attribute.String;
    hero_cta_link2: Schema.Attribute.String;
    solutions: Schema.Attribute.Component<'sections.process-section', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SectionsProcessSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_process_sections';
  info: {
    displayName: 'Process Section';
  };
  attributes: {
    steps: Schema.Attribute.Component<'elements.process-step', true>;
  };
}

export interface SectionsProductSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_product_sections';
  info: {
    displayName: 'Product Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    categories: Schema.Attribute.Component<'categories.categories', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsServiceSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_sections';
  info: {
    displayName: 'Service Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.String;
    services: Schema.Attribute.Component<'services.services', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTestimonialsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials_sections';
  info: {
    displayName: 'Testimonials Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    testimonials: Schema.Attribute.Component<
      'testimonial-card.testimonials',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface SectionsWorkflowSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_workflow_sections';
  info: {
    displayName: 'Workflow Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    steps: Schema.Attribute.Component<'workflow-step.steps', true>;
    title: Schema.Attribute.String;
  };
}

export interface ServicesServices extends Struct.ComponentSchema {
  collectionName: 'components_services_services';
  info: {
    displayName: 'services';
  };
  attributes: {
    description: Schema.Attribute.String;
    features: Schema.Attribute.Component<'features.features', true>;
    icon_name: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface StatsStats extends Struct.ComponentSchema {
  collectionName: 'components_stats_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    icon_name: Schema.Attribute.String;
    label: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface TestimonialCardTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_testimonial_card_testimonials';
  info: {
    displayName: 'testimonials';
  };
  attributes: {
    name: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    rating: Schema.Attribute.Integer;
    role_company: Schema.Attribute.String;
  };
}

export interface WorkflowStepSteps extends Struct.ComponentSchema {
  collectionName: 'components_workflow_step_steps';
  info: {
    displayName: 'steps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'advantages.advantages': AdvantagesAdvantages;
      'bullet-points.bullet-points': BulletPointsBulletPoints;
      'categories.categories': CategoriesCategories;
      'cities.cities': CitiesCities;
      'elements.process-step': ElementsProcessStep;
      'faqs.faqs': FaqsFaqs;
      'features.features': FeaturesFeatures;
      'links.links': LinksLinks;
      'mission-list.mission-list': MissionListMissionList;
      'sections.about-section': SectionsAboutSection;
      'sections.advantages-section': SectionsAdvantagesSection;
      'sections.coverage-section': SectionsCoverageSection;
      'sections.cta-section': SectionsCtaSection;
      'sections.faq-section': SectionsFaqSection;
      'sections.footer-section': SectionsFooterSection;
      'sections.hero-section': SectionsHeroSection;
      'sections.process-section': SectionsProcessSection;
      'sections.product-section': SectionsProductSection;
      'sections.service-section': SectionsServiceSection;
      'sections.testimonials-section': SectionsTestimonialsSection;
      'sections.workflow-section': SectionsWorkflowSection;
      'services.services': ServicesServices;
      'stats.stats': StatsStats;
      'testimonial-card.testimonials': TestimonialCardTestimonials;
      'workflow-step.steps': WorkflowStepSteps;
    }
  }
}

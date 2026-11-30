import { describe, it, expect } from 'vitest';
import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';
import AppFooter from '../../components/app/Footer.vue';
import { RouteName } from '../../constants/navigation';
import { CONTACT_EMAIL, SITE_TITLE } from '../../constants/site';

// NuxtLink stand-in: renders the route name so the test can check where each link goes
const NuxtLink = defineComponent({
  props: { to: { type: Object, required: true } },
  setup: (props, { slots }) => () => h('a', { 'data-to': (props.to as { name: string }).name }, slots.default?.()),
});

describe('AppFooter', () => {
  const mountFooter = () => mount(AppFooter, { global: { components: { NuxtLink } } });

  it('links to 隱私權政策, 使用條款 and the contact address', () => {
    const links = mountFooter().findAll('.app-footer__links a');
    expect(links.map((a) => a.text())).toEqual(['隱私權政策', '使用條款', '聯絡我們']);
    expect(links[0]!.attributes('data-to')).toBe(RouteName.Privacy);
    expect(links[1]!.attributes('data-to')).toBe(RouteName.Terms);
    expect(links[2]!.attributes('href')).toBe(`mailto:${CONTACT_EMAIL}`);
  });

  it('shows the copyright line with the current year', () => {
    expect(mountFooter().find('.app-footer__copyright').text()).toBe(`© ${new Date().getFullYear()} ${SITE_TITLE}`);
  });

  it('names the text logo for screen readers', () => {
    expect(mountFooter().find('.app-footer__logo').attributes('alt')).toBe(SITE_TITLE);
  });
});

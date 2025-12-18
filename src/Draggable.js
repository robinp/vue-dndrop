import { h } from 'vue';
import { getTagProps, validateTagProp } from './utils';

const wrapChild = (createElement, ctx) => {
  const tagProps = getTagProps(ctx, [
    'dndrop-draggable-wrapper',
    ctx.dragNotAllowed ? 'dndrop-not-draggable' : '',
  ]);
  if (!tagProps || tagProps.value == null || !ctx || !ctx.$slots || ctx.$slots.default === undefined) {
    // Probably some initial transient or else.
    // Return a bogus element.
    return createElement('div');
  }

  return createElement(
    tagProps.value,
    Object.assign({}, tagProps.props),
    ctx.$slots.default()
  );
};

export default {
  name: 'Draggable',
  props: {
    tag: {
      validator: validateTagProp,
      default: 'div',
    },
    dragNotAllowed: {
      type: Boolean,
      default: false,
    },
  },
  render: function () {
    return wrapChild(h, this);
  },
};

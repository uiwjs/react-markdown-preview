import React, { useEffect, useRef } from 'react';
import TestRenderer from 'react-test-renderer';
import { fireEvent, render } from '@testing-library/react';
import MarkdownPreview, { MarkdownPreviewRef } from '../core/src';
import CommonMarkdownPreview from '../core/src/common';

it('Should output a TestRenderer', async () => {
  const component = TestRenderer.create(<MarkdownPreview source="## Hello World!" />);
  let tree = component.toJSON();
  if (tree && !Array.isArray(tree)) {
    expect(tree.type).toEqual('div');
    expect(tree.props.disabled).toBeFalsy();
    expect(tree.props.onScroll).toBeUndefined();
    expect(tree.props.style).toBeUndefined();
    expect(tree.props.onMouseOver).toBeUndefined();
    expect(tree.props.className).toEqual('wmde-markdown wmde-markdown-color ');
  }
});

it('Test case prefixCls props', async () => {
  const component = TestRenderer.create(<MarkdownPreview prefixCls="" source="" />);
  let tree = component.toJSON();
  if (tree && !Array.isArray(tree)) {
    expect(tree.type).toEqual('div');
    expect(tree.props.disabled).toBeFalsy();
    expect(tree.props.onScroll).toBeUndefined();
    expect(tree.props.style).toBeUndefined();
    expect(tree.props.onMouseOver).toBeUndefined();
    expect(tree.props.className).toEqual(' ');
  }
});

it('MarkdownPreview className and style of wrapperElement', () => {
  const { container } = render(
    <MarkdownPreview
      className="own"
      style={{ color: 'red' }}
      wrapperElement={{ className: 'wrapper', style: { color: 'blue', padding: 8 } }}
    />,
  );
  const wrapper = container.firstChild as HTMLDivElement;
  expect(wrapper.className).toEqual('wmde-markdown wmde-markdown-color wrapper own');
  expect(wrapper.style.color).toEqual('red');
  expect(wrapper.style.padding).toEqual('8px');
});

it('MarkdownPreview anchor', async () => {
  const source = `### MarkdownPreview`;
  render(<MarkdownPreview source={source} />);
  const octicon = document.querySelector('.octicon-link');
  expect(Object.keys(octicon as any).length).toEqual(2);
  Object.keys(octicon as any).forEach((elm) => {
    const fiberNode = (octicon as any)[elm];
    expect(typeof fiberNode).toEqual('object');
    if (fiberNode['className']) {
      expect(fiberNode.className).toEqual('octicon octicon-link');
      expect(fiberNode.width).toEqual('16');
      expect(fiberNode.height).toEqual('16');
      expect(fiberNode['aria-hidden']).toEqual('true');
    }
  });
});

it('MarkdownPreview Ref', async () => {
  const source = `### MarkdownPreview`;
  function Demo() {
    const ref = useRef<MarkdownPreviewRef>(null);
    useEffect(() => {
      if (ref.current) {
        expect(Object.keys(ref.current)).toEqual([ 'source', 'rehypePlugins', 'mdp' ]);
      }
    });
    return (
      <MarkdownPreview ref={ref} source={source} />
    );
  }
  render(<Demo />);
});

it.each([true, false])('MarkdownPreview copy button when copying returns %s', (copied) => {
  document.execCommand = jest.fn(() => copied);
  const { container } = render(<MarkdownPreview source={'```js\nconst a = 1;\n```'} />);
  const button = container.querySelector('.copied') as HTMLDivElement;
  fireEvent.click(button);
  expect(document.execCommand).toHaveBeenCalledWith('copy');
  expect(button.classList.contains('active')).toEqual(copied);
});

it('Common MarkdownPreview entrypoint', async () => {
  const component = TestRenderer.create(<CommonMarkdownPreview source="```js\nconst a = 1;\n```" />);
  const tree = component.toJSON();
  if (tree && !Array.isArray(tree)) {
    expect(tree.type).toEqual('div');
    expect(tree.props.className).toEqual('wmde-markdown wmde-markdown-color ');
  }
});

import { Form } from 'Forms';
import { strictEqual } from 'assert';
import React from 'react';
import { spy, stub } from 'sinon';
import {
  fireEvent,
  render,
} from 'test-utils';

describe('Form', function () {
  it('handles submission without passing submitHandler to the DOM', function () {
    const errors = spy(console, 'error');
    const submitStub = stub();
    const renderResult = render(
      <Form
        id="testForm"
        label="Test Form"
        submitHandler={submitStub}
      />
    );
    const form = renderResult.getByRole('form', { name: 'Test Form' });
    const warned = errors.getCalls().some(({ args }) => (
      args.join(' ').includes('submitHandler')
    ));
    strictEqual(warned, false);
    strictEqual(fireEvent.submit(form), false);
    strictEqual(submitStub.calledOnce, true);
  });

  it('prevents default submission without a submitHandler', function () {
    const { getByRole } = render(<Form id="testForm" label="Test Form" />);
    strictEqual(fireEvent.submit(getByRole('form')), false);
  });
});

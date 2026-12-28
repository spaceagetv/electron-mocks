import { expect } from 'chai'
import { MockView } from '../src/MockView'

describe('MockView', () => {
  it('should spy on setLayout method', () => {
    const view = new MockView()
    view.setLayout({ type: 'flex' })
    expect(view.setLayout.calledOnceWithExactly({ type: 'flex' })).to.be.true
  })
})

import type { PlayerModalProp } from '../global/types';

export default function PlayerModal({ currentName, save, close }: PlayerModalProp) {
  function submitHandler(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    if (name?.toString()?.trim()?.length) save(name.toString());
    e.currentTarget.reset();
    close();
  }
  return (
    <form onSubmit={submitHandler} className="playerForm">
      <label htmlFor="name"></label>
      <input
        type="text"
        name="name"
        id="name"
        className="name"
        placeholder="new name"
        defaultValue={currentName}
      />
      <div className="formButtons">
        <input className="saveButton" type="submit" value={'Save'} />

        <button className="cancelButton" onClick={() => close()}>
          Cancel
        </button>
      </div>
    </form>
  );
}

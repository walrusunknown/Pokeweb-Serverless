it.each(["1", "2"])("updates streaming runtime v%s without rebuilding its animation archives", async (version) => {
    const project = makeRuntimeInstallProject("B2");
    const path = "patches/PokewebAnimStreamsB2.dll";
    project.codeInjection!.modules = [{ path, target: "patches", fileName: "PokewebAnimStreamsB2.dll", version }];
    const streams = Uint8Array.of(1, 2, 3);
    project.fileSystem!.additions!["w2anim/streams.bin"] = streams;
    project.pwanAnimations = { overrides: [], runtimeInstalled: true, dirty: false };
    project.trainerPwanAnimations = { overrides: [], runtimeInstalled: true, dirty: false };
    stubRuntimeAssetFetch();
    expect(getPwanRuntimeStatus(project)).toMatchObject({ installed: true, streaming: true, updateAvailable: true });

    await installPwanRuntime(project);

    expect(project.codeInjection!.modules).toEqual([expect.objectContaining({ path, version: "3" })]);
    expect(project.fileSystem!.additions!["w2anim/streams.bin"]).toBe(streams);
    expect(project.pwanAnimations.dirty).toBe(false);
    expect(project.trainerPwanAnimations.dirty).toBe(false);
    expect(getPwanRuntimeStatus(project)).toMatchObject({ installed: true, streaming: true, updateAvailable: false });
  });

  it("shows all five GIF source links alongside the manual imports", () => {
    const project = makeRuntimeInstallProject("W2");
    for (const path of PWAN_W2_RUNTIME_PATHS) project.fileSystem!.additions![path] = new Uint8Array();
    const root = { innerHTML: "", querySelector: () => null } as unknown as HTMLElement;

    renderPwanAnimationEditor(project, root, { activeSpeciesId: 1 });

    expect(root.innerHTML.match(/href="https:\/\/docs\.google\.com\/spreadsheets\//gu)).toHaveLength(4);
    for (const source of ["Gen 6", "Gen 7", "Gen 8", "Gen 9", "Eevee Expo"]) expect(root.innerHTML).toContain(`>${source}</a>`);
    expect(root.innerHTML).toContain('href="https://eeveeexpo.com/resources/1544/"');
    expect(root.innerHTML).toContain("Pokemon Gifs can be found from these sources, remember to credit appropriately if used");
    expect(root.innerHTML).toContain('id="pwan-front-gif"');
    expect(root.innerHTML).toContain('id="pwan-back-gif"');
  });
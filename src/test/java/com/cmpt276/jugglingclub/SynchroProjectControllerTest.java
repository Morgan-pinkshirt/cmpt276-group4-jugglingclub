package com.cmpt276.jugglingclub;

import com.cmpt276.jugglingclub.controllers.SynchroProjectController;
import com.cmpt276.jugglingclub.models.SynchroProject;
import com.cmpt276.jugglingclub.models.SynchroProjectRepository;
import com.cmpt276.jugglingclub.models.user;
import com.cmpt276.jugglingclub.roles.Role;
import com.cmpt276.jugglingclub.roles.RoleService;
import com.cmpt276.jugglingclub.services.SynchroProjectService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.util.ReflectionTestUtils;

import tools.jackson.databind.json.JsonMapper;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class SynchroProjectControllerTest {

    @Mock
    private SynchroProjectRepository repository;

    private SynchroProjectService service;
    private SynchroProjectController controller;
    private MockHttpSession session;

    private final byte[] audioData = {1, 2, 3, 4};

    @BeforeEach
    void setUp() {
        service = new SynchroProjectService(
                JsonMapper.builder().build());

        controller = new SynchroProjectController(
                repository, service, new RoleService());

        user member = new user("billy", "password");
        member.setUid(1);
        member.setRole(Role.MEMBER);

        session = new MockHttpSession();
        session.setAttribute("user", member);
    }

    private String projectJson(String name) {
        return """
                {
                    "schemaVersion": 1,
                    "projectType": "synchro",
                    "projectName": "%s",
                    "duration": 10,
                    "musicStart": 0,
                    "musicEnd": 10,
                    "moments": [
                        {
                            "id": "moment1",
                            "title": "Moment 1",
                            "start": 0,
                            "end": 5,
                            "options": {
                                "productType": "ball"
                            }
                        }
                    ]
                }
                """.formatted(name);
    }

    private MockMultipartFile audioFile() {
        return new MockMultipartFile(
                "audioFile", "test.mp3",
                "audio/mpeg", audioData);
    }

    private void mockSave() {
        when(repository.save(any(SynchroProject.class)))
                .thenAnswer(invocation -> {
                    SynchroProject project = invocation.getArgument(0);
                    ReflectionTestUtils.setField(project, "id", 1L);
                    return project;
                });
    }

    private SynchroProject createSavedProject() throws Exception {
        var archive = service.createArchive(
                projectJson("Test Project"), audioFile());

        SynchroProject project = new SynchroProject();
        ReflectionTestUtils.setField(project, "id", 1L);

        project.setOwnerUid(1);
        project.setProjectName("Test Project");
        project.setAudioFileName("test.mp3");
        project.setDurationSeconds(10.0);
        project.setMomentCount(1);
        project.setArchiveData(archive.archiveData());

        return project;
    }

    @Test
    void testSaveAndLoadProject() throws Exception {
        mockSave();

        ResponseEntity<?> result = controller.createProject(
                projectJson("Test Project"), audioFile(), session);

        assertEquals(HttpStatus.CREATED, result.getStatusCode());

        ArgumentCaptor<SynchroProject> captor =
                ArgumentCaptor.forClass(SynchroProject.class);

        verify(repository).save(captor.capture());

        SynchroProject saved = captor.getValue();

        assertEquals("Test Project", saved.getProjectName());
        assertEquals(1, saved.getOwnerUid());
        assertEquals(1, saved.getMomentCount());

        when(repository.findByIdAndOwnerUid(1L, 1))
                .thenReturn(Optional.of(saved));

        assertEquals(HttpStatus.OK,
                controller.getProjectJson(1L, session).getStatusCode());

        assertArrayEquals(audioData,
                (byte[]) controller.getProjectAudio(1L, session).getBody());
    }

    @Test
    void testUpdateProject() throws Exception {
        SynchroProject project = createSavedProject();

        when(repository.findByIdAndOwnerUid(1L, 1))
                .thenReturn(Optional.of(project));

        ResponseEntity<?> result = controller.updateProject(
                1L, projectJson("Updated Project"),
                audioFile(), session);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertEquals("Updated Project", project.getProjectName());
        assertEquals(1L, project.getId());

        verify(repository).save(project);
    }

    @Test
    void testExportAndImportProject() throws Exception {
        SynchroProject project = createSavedProject();

        when(repository.findByIdAndOwnerUid(1L, 1))
                .thenReturn(Optional.of(project));

        ResponseEntity<?> exported =
                controller.exportProject(1L, session);

        assertEquals(HttpStatus.OK, exported.getStatusCode());

        byte[] zipData = (byte[]) exported.getBody();

        assertNotNull(zipData);
        assertArrayEquals(project.getArchiveData(), zipData);

        MockMultipartFile file = new MockMultipartFile(
                "file", "project.zip",
                "application/zip", zipData);

        mockSave();

        ResponseEntity<?> imported =
                controller.importProject(file, session);

        assertEquals(HttpStatus.CREATED, imported.getStatusCode());

        ArgumentCaptor<SynchroProject> captor =
                ArgumentCaptor.forClass(SynchroProject.class);

        verify(repository).save(captor.capture());

        SynchroProject saved = captor.getValue();

        assertEquals("Test Project", saved.getProjectName());
        assertEquals(1, saved.getOwnerUid());
        assertEquals(1, saved.getMomentCount());
        assertArrayEquals(zipData, saved.getArchiveData());
    }

    @Test
    void testInvalidZip() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "invalid.zip",
                "application/zip", new byte[]{1, 2, 3});

        assertThrows(IllegalArgumentException.class,
                () -> controller.importProject(file, session));

        verify(repository, never()).save(any());
    }

    @Test
    void testUnauthorizedAccess() {
        ResponseEntity<?> result = controller.listProjects(
                new MockHttpSession());

        assertEquals(HttpStatus.UNAUTHORIZED,
                result.getStatusCode());

        verifyNoInteractions(repository);
    }

    @Test
    void testOtherUserProject() {
        when(repository.findByIdAndOwnerUid(2L, 1))
                .thenReturn(Optional.empty());

        ResponseEntity<?> result =
                controller.getProject(2L, session);

        assertEquals(HttpStatus.NOT_FOUND,
                result.getStatusCode());
    }
}
